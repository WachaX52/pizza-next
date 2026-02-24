import Database from 'better-sqlite3';
import path from 'path';
import { Promotion } from '@/types/promotion.types';

export function migratePromotions() {
  const dbPath = path.join(process.cwd(), 'database.db');
  const db = new Database(dbPath);

  console.log('🔄 Migrating promotions table...');

  // Drop old table and create new one
  db.exec(`
    DROP TABLE IF EXISTS promotions;

    CREATE TABLE promotions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      discount_percent INTEGER NOT NULL DEFAULT 0,
      discount_amount INTEGER DEFAULT 0,
      image TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('percentage', 'combo', 'bogo', 'free_delivery', 'fixed_amount')),
      conditions TEXT NOT NULL,
      stackable BOOLEAN DEFAULT 0,
      active BOOLEAN DEFAULT 1,
      priority INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log('✅ Promotions table migrated!');

  // Seed new promotions with business logic
  const promotions = [
    {
      title: '🎉 Безкоштовна доставка',
      description: 'При замовленні від 500₴ доставка абсолютно безкоштовна!',
      discount_percent: 0,
      discount_amount: 0,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      type: 'free_delivery',
      conditions: JSON.stringify({
        min_total: 500
      }),
      stackable: 0,
      active: 1,
      priority: 5,
    },
    
    {
      title: '💰 Знижка 100₴ на замовлення',
      description: 'Отримайте фіксовану знижку 100₴ при замовленні від 600₴',
      discount_percent: 0,
      discount_amount: 100,
      image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800',
      type: 'fixed_amount',
      conditions: JSON.stringify({
        min_total: 600
      }),
      stackable: 0,
      active: 1,
      priority: 6,
    },
  ];

  const stmt = db.prepare(`
    INSERT INTO promotions (
      title, description, discount_percent, discount_amount, 
      image, type, conditions, stackable, active, priority
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  promotions.forEach((promo) => {
    stmt.run(
      promo.title,
      promo.description,
      promo.discount_percent,
      promo.discount_amount,
      promo.image,
      promo.type,
      promo.conditions,
      promo.stackable,
      promo.active,
      promo.priority
    );
  });

  db.close();
  console.log('✅ Promotions seeded successfully!');
  console.log(`📊 Total promotions: ${promotions.length}`);
}

// Run if executed directly
migratePromotions();
