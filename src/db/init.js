import db from './index.js';

db.exec(`
  CREATE TABLE IF NOT EXISTS pizzas (
    "id"	INTEGER NOT NULL UNIQUE,
	"name"	TEXT NOT NULL,
	"price" INTEGER NOT NULL,
	"title"	TEXT NOT NULL,
	"description"	TEXT NOT NULL,
	"image"	TEXT NOT NULL,
	"category"	TEXT,
	PRIMARY KEY("id" AUTOINCREMENT)
  );
`);

console.log('DB initialized');