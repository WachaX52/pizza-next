import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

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
    const db = getDb();

    const drinks = db
      .prepare('SELECT * FROM drinks ORDER BY category, name')
      .all() as Drink[];

    return NextResponse.json(drinks);
  } catch (error) {
    console.error('Get drinks error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
