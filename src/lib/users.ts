import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

const USERS_FILE = path.resolve('data/users.json');

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  organization?: string;
  createdAt: string;
}

function readUsers(): User[] {
  if (!fs.existsSync(USERS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeUsers(users: User[]): void {
  fs.mkdirSync(path.dirname(USERS_FILE), { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

export async function createUser(
  name: string,
  email: string,
  password: string,
  role: string,
  organization?: string
): Promise<User> {
  const users = readUsers();
  if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('An account with this email already exists.');
  }
  const user: User = {
    id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    passwordHash: await bcrypt.hash(password, 12),
    role,
    organization,
    createdAt: new Date().toISOString(),
  };
  writeUsers([...users, user]);
  return user;
}

export async function verifyCredentials(email: string, password: string): Promise<User | null> {
  const users = readUsers();
  const user = users.find(u => u.email === email.toLowerCase());
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}
