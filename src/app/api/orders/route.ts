import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/middleware';
import { getDb } from '@/lib/db';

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

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const db = getDb();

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

    const db = getDb();

    // Create order with items as JSON
    const orderStmt = db.prepare(
      'INSERT INTO orders (user_id, items, total, status) VALUES (?, ?, ?, ?)'
    );
    const orderResult = orderStmt.run(
      user.id, 
      JSON.stringify(items), 
      total, 
      'completed'
    );
    const orderId = orderResult.lastInsertRowid;

    // Create order items in separate table
    const itemStmt = db.prepare(
      'INSERT INTO order_items (order_id, pizza_name, quantity, price) VALUES (?, ?, ?, ?)'
    );

    for (const item of items) {
      itemStmt.run(orderId, item.name, item.quantity, item.price);
    }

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
