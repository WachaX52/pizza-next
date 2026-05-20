import { getDb } from '@/lib/db';

export async function GET() {
  const db = getDb();
  const pizzas = db.prepare('SELECT * FROM pizzas').all();
  return new Response(JSON.stringify(pizzas), {
    headers: { 'Content-Type': 'application/json' },
  });
}
