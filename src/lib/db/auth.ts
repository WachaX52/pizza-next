import Database from 'better-sqlite3';
import path from 'path';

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

export function getAuthDb() {
  const dbPath = path.join(process.cwd(), 'database.db');
  const db = new Database(dbPath);

  // Create users table if not exists
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return db;
}

export function createUser(email: string, hashedPassword: string): User {
  const db = getAuthDb();
  
  const stmt = db.prepare(
    'INSERT INTO users (email, password) VALUES (?, ?)'
  );
  
  const result = stmt.run(email, hashedPassword);
  
  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(result.lastInsertRowid) as User;
  
  db.close();
  return user;
}

export function findUserByEmail(email: string): User | undefined {
  const db = getAuthDb();
  const user = db
    .prepare('SELECT * FROM users WHERE email = ?')
    .get(email) as User | undefined;
  db.close();
  return user;
}

export function findUserById(id: number): User | undefined {
  const db = getAuthDb();
  const user = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(id) as User | undefined;
  db.close();
  return user;
}

export function removePassword(user: User): UserWithoutPassword {
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
