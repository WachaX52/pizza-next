import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import path from 'path';

interface Drink {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  volume: string;
  category: string;
  created_at: string;
}

export async function GET() {
  try {
    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);

    // Create table if not exists
    db.exec(`
      CREATE TABLE IF NOT EXISTS drinks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        price INTEGER NOT NULL,
        image TEXT NOT NULL,
        volume TEXT NOT NULL,
        category TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    const drinks = db
      .prepare('SELECT * FROM drinks ORDER BY category, name')
      .all() as Drink[];

    db.close();

    return NextResponse.json(drinks);
  } catch (error) {
    console.error('Get drinks error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
