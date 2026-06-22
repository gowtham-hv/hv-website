/**
 * One-time migration: seed Storyblok from local content.
 *   SB_PAT=<personal-access-token> node scripts/migrate-to-storyblok.mjs
 *
 * Idempotent: re-running updates existing stories (matched by full_slug).
 * Creates folders blog/, docs/<cat>/, careers/, features/ and publishes stories.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import matter from 'gray-matter';

const PAT = process.env.SB_PAT;
const SPACE = process.env.SB_SPACE || '293246001970823';
if (!PAT) { console.error('Missing SB_PAT env var'); process.exit(1); }
const MAPI = `https://mapi.storyblok.com/v1/spaces/${SPACE}`;
const ROOT = path.resolve('src/content');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(method, url, body) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(MAPI + url, {
      method,
      headers: { Authorization: PAT, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429) { await sleep(1500); continue; }
    await sleep(220); // stay under MAPI rate limit
    if (!res.ok) throw new Error(`${method} ${url} -> ${res.status} ${await res.text()}`);
    return res.status === 204 ? null : res.json();
  }
  throw new Error(`Rate limited: ${method} ${url}`);
}

// --- map existing stories: full_slug -> id ---
const existing = new Map();
async function loadExisting() {
  for (let page = 1; ; page++) {
    const data = await api('GET', `/stories/?per_page=100&page=${page}`);
    const stories = data.stories || [];
    for (const s of stories) existing.set(s.full_slug, s.id);
    if (stories.length < 100) break;
  }
}

async function ensureFolder(name, slug, parentId = 0, fullSlug) {
  if (existing.has(fullSlug)) return existing.get(fullSlug);
  const { story } = await api('POST', '/stories/', {
    story: { name, slug, parent_id: parentId, is_folder: true },
  });
  existing.set(fullSlug, story.id);
  console.log('  + folder', fullSlug);
  return story.id;
}

// Local snapshot written alongside the push, used as a fallback if Storyblok
// is ever unreachable (see src/lib/storyblok.ts).
const snapshot = [];

async function upsertStory(name, slug, parentId, fullSlug, content) {
  snapshot.push({ name, slug, full_slug: fullSlug, content });
  const payload = { story: { name, slug, parent_id: parentId, content }, publish: 1 };
  if (existing.has(fullSlug)) {
    await api('PUT', `/stories/${existing.get(fullSlug)}`, payload);
    console.log('  ~ updated', fullSlug);
  } else {
    const { story } = await api('POST', '/stories/', payload);
    existing.set(fullSlug, story.id);
    console.log('  + created', fullSlug);
  }
}

// Extract a balanced array literal `const <name> = [ ... ]` from an .astro file.
function extractArray(file, varName) {
  const src = fs.readFileSync(file, 'utf8');
  const start = src.indexOf(`const ${varName} = [`);
  if (start < 0) throw new Error(`${varName} not found in ${file}`);
  let i = src.indexOf('[', start), depth = 0, end = -1;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (c === '[') depth++;
    else if (c === ']') { depth--; if (depth === 0) { end = j; break; } }
  }
  const literal = src.slice(i, end + 1);
  // eslint-disable-next-line no-new-func
  return Function(`"use strict"; return (${literal});`)();
}

async function main() {
  console.log('Loading existing stories...');
  await loadExisting();

  // ===== BLOG =====
  console.log('\nBlog:');
  const blogFolder = await ensureFolder('Blog', 'blog', 0, 'blog');
  for (const f of fs.readdirSync(path.join(ROOT, 'blog')).filter((f) => f.endsWith('.mdx'))) {
    const { data, content } = matter(fs.readFileSync(path.join(ROOT, 'blog', f), 'utf8'));
    const slug = f.replace(/\.mdx$/, '');
    await upsertStory(data.title, slug, blogFolder, `blog/${slug}`, {
      component: 'blogPost',
      title: data.title, excerpt: data.excerpt, author: data.author,
      authorInitials: data.authorInitials, date: data.date, category: data.category,
      readTime: data.readTime, featured: !!data.featured, body: content.trim(),
      glyph: data.glyph || '', coverColor: data.coverColor || '',
    });
  }

  // ===== DOCS =====
  console.log('\nDocs:');
  const docsFolder = await ensureFolder('Knowledge Base', 'docs', 0, 'docs');
  const docCats = fs.readdirSync(path.join(ROOT, 'docs')).filter((d) =>
    fs.statSync(path.join(ROOT, 'docs', d)).isDirectory());
  for (const cat of docCats) {
    const catFolder = await ensureFolder(cat, cat, docsFolder, `docs/${cat}`);
    for (const f of fs.readdirSync(path.join(ROOT, 'docs', cat)).filter((f) => f.endsWith('.mdx'))) {
      const { data, content } = matter(fs.readFileSync(path.join(ROOT, 'docs', cat, f), 'utf8'));
      const slug = f.replace(/\.mdx$/, '');
      await upsertStory(data.title, slug, catFolder, `docs/${cat}/${slug}`, {
        component: 'docArticle',
        title: data.title, description: data.description, category: data.category,
        order: String(data.order ?? 99), body: content.trim(),
      });
    }
  }

  // ===== CAREERS =====
  console.log('\nCareers:');
  const careersFolder = await ensureFolder('Careers', 'careers', 0, 'careers');
  const roles = JSON.parse(fs.readFileSync('src/data/careers.json', 'utf8'));
  const toMdList = (arr) => arr.map((x) => `- ${x}`).join('\n');
  for (const r of roles) {
    await upsertStory(r.title, r.id, careersFolder, `careers/${r.id}`, {
      component: 'jobRole',
      title: r.title, team: r.team, location: r.location, type: r.type,
      summary: r.summary, stack: r.stack.join(', '),
      responsibilities: toMdList(r.responsibilities),
      requirements: toMdList(r.requirements),
    });
  }

  // ===== FEATURES =====
  console.log('\nFeatures:');
  const featFolder = await ensureFolder('Features', 'features', 0, 'features');
  const categories = JSON.parse(fs.readFileSync('src/data/features.json', 'utf8'));
  for (const cat of categories) {
    await upsertStory(cat.title, cat.id, featFolder, `features/${cat.id}`, {
      component: 'featureCategory',
      icon: cat.icon, title: cat.title, blurb: cat.blurb,
      items: cat.items.map((it) => ({
        _uid: randomUUID(), component: 'featureItem',
        name: it.name, desc: it.desc, badge: it.badge || '',
      })),
    });
  }

  // Write the local fallback snapshot (content stories only, not folders).
  fs.mkdirSync('src/data', { recursive: true });
  fs.writeFileSync('src/data/storyblok-fallback.json', JSON.stringify(snapshot, null, 2));
  console.log(`\nWrote fallback snapshot: src/data/storyblok-fallback.json (${snapshot.length} stories)`);

  console.log('\n✅ Migration complete.');
}

main().catch((e) => { console.error('\n❌', e.message); process.exit(1); });
