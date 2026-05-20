import { getDb } from './index';

export interface User {
  id: number;
  email: string;
  password: string;
  created_at: string;
}

export interface UserWithoutPassword {
  id: number;
  email: string;
  created_at: string;
}

export function createUser(email: string, hashedPassword: string): User {
  const db = getDb();
  
  const stmt = db.prepare(
    'INSERT INTO users (email, password) VALUES (?, ?)'
  );
  
  const result = stmt.run(email, hashedPassword);
  
  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(result.lastInsertRowid) as User;
  
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  const db = getDb();
  const user = db
    .prepare('SELECT * FROM users WHERE email = ?')
    .get(email) as User | undefined;
  return user;
}

export function findUserById(id: number): User | undefined {
  const db = getDb();
  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(id) as User | undefined;
  return user;
}

export function removePassword(user: User): UserWithoutPassword {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
