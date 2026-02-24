import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import path from 'path';
import { Promotion, PromotionConditions } from '@/types/promotion.types';

interface PromotionRow {
  id: number;
  title: string;
  description: string;
  discount_percent: number;
  discount_amount: number;
  image: string;
  type: string;
  conditions: string;
  stackable: number;
  active: number;
  priority: number;
  created_at: string;
}

export async function GET() {
  try {
    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);

    const promotions = db
      .prepare('SELECT * FROM promotions WHERE active = 1 ORDER BY priority DESC, created_at DESC')
      .all() as PromotionRow[];

    db.close();

    // Parse JSON conditions
    const parsedPromotions: Promotion[] = promotions.map(promo => ({
      ...promo,
      type: promo.type as Promotion['type'],
      conditions: JSON.parse(promo.conditions) as PromotionConditions,
      stackable: Boolean(promo.stackable),
      active: Boolean(promo.active),
    }));

    return NextResponse.json(parsedPromotions);
  } catch (error) {
    console.error('Get promotions error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
