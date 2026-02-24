-- Drop old promotions table and create new one with extended fields
DROP TABLE IF EXISTS promotions;

CREATE TABLE promotions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  discount_percent INTEGER NOT NULL DEFAULT 0,
  discount_amount INTEGER DEFAULT 0,
  image TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('percentage', 'combo', 'bogo', 'free_delivery', 'fixed_amount')),
  conditions TEXT NOT NULL, -- JSON string with conditions
  stackable BOOLEAN DEFAULT 0,
  active BOOLEAN DEFAULT 1,
  priority INTEGER DEFAULT 0, -- Higher priority = applied first
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Example conditions JSON structure:
-- {
--   "min_items": 2,
--   "item_types": ["pizza"],
--   "min_total": 500,
--   "required_items": {
--     "pizza": 1,
--     "drink": 1
--   }
-- }
