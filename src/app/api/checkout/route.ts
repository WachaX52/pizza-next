import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/middleware';
import Database from 'better-sqlite3';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, phone, address, comment, paymentMethod, items, total } = body;

    if (!name || !phone || !address || !items || !total) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const dbPath = path.join(process.cwd(), 'database.db');
    const db = new Database(dbPath);

    // Create order
    const orderStmt = db.prepare(`
      INSERT INTO orders (
        user_id, total, status, 
        customer_name, customer_phone, delivery_address, 
        comment, payment_method
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const orderResult = orderStmt.run(
      user.id,
      total,
      'pending',
      name,
      phone,
      address,
      comment || null,
      paymentMethod
    );

    const orderId = orderResult.lastInsertRowid;

    // Create order items
    const itemStmt = db.prepare(`
      INSERT INTO order_items (
        order_id, pizza_name, quantity, price, item_type, item_id
      ) VALUES (?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      itemStmt.run(
        orderId,
        item.name,
        item.quantity,
        item.price,
        item.type || 'pizza',
        item.id || null
      );
    }

    db.close();

    return NextResponse.json({
      success: true,
      orderId,
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
