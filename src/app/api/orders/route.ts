import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/middleware';
import Database from 'better-sqlite3';
import path from 'path';

interface OrderItem {
  pizza_name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  user_id: number;
  total: number;
  status: string;
  created_at: string;
  items: OrderItem[];
}

function initOrdersTables() {
  const dbPath = path.join(process.cwd(), 'database.db');
  const db = new Database(dbPath);

  // Create orders table
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      total REAL NOT NULL,
      status TEXT DEFAULT 'completed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Create order_items table
  db.exec(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      pizza_name TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id)
    )
  `);

  db.close();
}

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Initialize tables if not exist
    initOrdersTables();

    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);

    // Get orders for user
    const orders = db
      .prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC')
      .all(user.id) as Array<{
        id: number;
        user_id: number;
        total: number;
        status: string;
        created_at: string;
      }>;

    // Get items for each order
    const ordersWithItems: Order[] = orders.map((order) => {
      const items = db
        .prepare('SELECT pizza_name, quantity, price FROM order_items WHERE order_id = ?')
        .all(order.id) as OrderItem[];

      return {
        ...order,
        items,
      };
    });

    db.close();

    return NextResponse.json({ orders: ordersWithItems });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { items, total } = await request.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid order items' },
        { status: 400 }
      );
    }

    // Initialize tables if not exist
    initOrdersTables();

    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);

    // Create order
    const orderStmt = db.prepare(
      'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)'
    );
    const orderResult = orderStmt.run(user.id, total, 'completed');
    const orderId = orderResult.lastInsertRowid;

    // Create order items
    const itemStmt = db.prepare(
      'INSERT INTO order_items (order_id, pizza_name, quantity, price) VALUES (?, ?, ?, ?)'
    );

    for (const item of items) {
      itemStmt.run(orderId, item.name, item.quantity, item.price);
    }

    db.close();

    return NextResponse.json({
      success: true,
      orderId,
    });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
