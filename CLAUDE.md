# CLAUDE.md — hv-website-v2

Marketing and documentation website for **Healthy Vignettes** — a HIPAA-aligned medical AI scribe and healthcare management platform.

**Stack:** Astro 6.4.7 + React + MDX + Tailwind v4 + Storyblok CMS  
**Ports:** dev server at `:4321`  
**Auth:** JWT via `jose`, file-based user store at `data/users.json` (gitignored)  
**Email:** Resend — set `RESEND_API_KEY` in `.env`

## Key commands

```bash
npm run dev      # dev server :4321
npm run build    # static + SSR build → dist/
npm run preview  # preview built site
```

## Auth gate

`/features` and `/docs` are protected — require sign-in.  
Middleware at `src/middleware.ts`. Cookies: `hv_token` (non-httpOnly, 7-day JWT).  
Sign-up at `/signup`, sign-in at `/signin`.

## Products shown publicly (minimal teaser only)

1. **EHR Platform** — `/platform`
2. **Data Migration** — EHR-to-EHR porting
3. **Healthcare Hiring** — staffing platform

Detailed docs and features are behind the auth gate — do not expose IP publicly.

## Design system

Always read `DESIGN.md` before making any visual or UI decisions.  
All font choices, colors, spacing, and aesthetic direction are defined there.  
Do not deviate without explicit user approval.  
In QA mode, flag any code that doesn't match `DESIGN.md`.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. The
skill has multi-step workflows, checklists, and quality gates that produce better
results than an ad-hoc answer. When in doubt, invoke the skill. A false positive is
cheaper than a false negative.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke /office-hours
- Strategy, scope, "think bigger", "what should we build" → invoke /plan-ceo-review
- Architecture, "does this design make sense" → invoke /plan-eng-review
- Design system, brand, "how should this look" → invoke /design-consultation
- Design review of a plan → invoke /plan-design-review
- Developer experience of a plan → invoke /plan-devex-review
- "Review everything", full review pipeline → invoke /autoplan
- Bugs, errors, "why is this broken", "wtf", "this doesn't work" → invoke /investigate
- Test the site, find bugs, "does this work" → invoke /qa (or /qa-only for report only)
- Code review, check the diff, "look at my changes" → invoke /review
- Visual polish, design audit, "this looks off" → invoke /design-review
- Developer experience audit, try onboarding → invoke /devex-review
- Ship, deploy, create a PR, "send it" → invoke /ship
- Merge + deploy + verify → invoke /land-and-deploy
- Configure deployment → invoke /setup-deploy
- Post-deploy monitoring → invoke /canary
- Update docs after shipping → invoke /document-release
- Weekly retro, "how'd we do" → invoke /retro
- Second opinion, codex review → invoke /codex
- Safety mode, careful mode, lock it down → invoke /careful or /guard
- Restrict edits to a directory → invoke /freeze or /unfreeze
- Upgrade gstack → invoke /gstack-upgrade
- Save progress, "save my work" → invoke /context-save
- Resume, restore, "where was I" → invoke /context-restore
- Security audit, OWASP, "is this secure" → invoke /cso
- Make a PDF, document, publication → invoke /make-pdf
- Launch real browser for QA → invoke /open-gstack-browser
- Import cookies for authenticated testing → invoke /setup-browser-cookies
- Performance regression, page speed, benchmarks → invoke /benchmark
- Review what gstack has learned → invoke /learn
- Tune question sensitivity → invoke /plan-tune
- Code quality dashboard → invoke /health
