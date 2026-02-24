import db from '@/db/index.js'; // путь к твоей базе

export async function GET() {
  const pizzas = db.prepare('SELECT * FROM pizzas').all();
  return new Response(JSON.stringify(pizzas), {
    headers: { 'Content-Type': 'application/json' },
  });
}
