import Database from 'better-sqlite3';
import path from 'path';

export function seedExtendedData() {
  const dbPath = path.join(process.cwd(), 'database.db');
  const db = new Database(dbPath);

  // Seed Promotions
  const promotions = [
    {
      title: '🔥 Знижка 20% на всі піци',
      description: 'Замовте будь-яку піцу та отримайте знижку 20%! Акція діє до кінця місяця.',
      discount_percent: 20,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
      active: 1,
    },
    {
      title: '🍕 2 піци за ціною 1',
      description: 'Купуйте дві піци та платіть тільки за одну! Ідеально для компанії.',
      discount_percent: 50,
      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800',
      active: 1,
    },
    {
      title: '🎉 Безкоштовна доставка',
      description: 'При замовленні від 500₴ доставка абсолютно безкоштовна!',
      discount_percent: 0,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      active: 1,
    },
    {
      title: '🌟 Комбо: Піца + Напій',
      description: 'Замовте піцу та напій разом і отримайте знижку 15%',
      discount_percent: 15,
      image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=800',
      active: 1,
    },
  ];

  const promotionStmt = db.prepare(`
    INSERT OR IGNORE INTO promotions (title, description, discount_percent, image, active)
    VALUES (?, ?, ?, ?, ?)
  `);

  promotions.forEach((promo) => {
    promotionStmt.run(
      promo.title,
      promo.description,
      promo.discount_percent,
      promo.image,
      promo.active
    );
  });

  // Seed Drinks
  const drinks = [
    {
      name: 'Coca-Cola',
      description: 'Класична кола',
      price: 45,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Fanta Orange',
      description: 'Апельсиновий напій',
      price: 45,
      image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Sprite',
      description: 'Лимонно-лаймовий напій',
      price: 45,
      image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Апельсиновий сік',
      description: 'Свіжовичавлений апельсиновий сік',
      price: 60,
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      volume: '0.3L',
      category: 'соки',
    },
    {
      name: 'Яблучний сік',
      description: 'Натуральний яблучний сік',
      price: 55,
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400',
      volume: '0.3L',
      category: 'соки',
    },
    {
      name: 'Вода мінеральна',
      description: 'Газована мінеральна вода',
      price: 30,
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
      volume: '0.5L',
      category: 'вода',
    },
    {
      name: 'Вода негазована',
      description: 'Чиста питна вода',
      price: 25,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
      volume: '0.5L',
      category: 'вода',
    },
    {
      name: 'Red Bull',
      description: 'Енергетичний напій',
      price: 70,
      image: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400',
      volume: '0.25L',
      category: 'енергетики',
    },
    {
      name: 'Лимонад домашній',
      description: 'Освіжаючий домашній лимонад',
      price: 50,
      image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=400',
      volume: '0.4L',
      category: 'лимонади',
    },
    {
      name: 'Холодний чай',
      description: 'Холодний чай з лимоном',
      price: 40,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
      volume: '0.5L',
      category: 'чай',
    },
  ];

  const drinkStmt = db.prepare(`
    INSERT OR IGNORE INTO drinks (name, description, price, image, volume, category)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  drinks.forEach((drink) => {
    drinkStmt.run(
      drink.name,
      drink.description,
      drink.price,
      drink.image,
      drink.volume,
      drink.category
    );
  });

  // Seed More Pizzas
  const newPizzas = [
    {
      name: 'Барбекю',
      title: 'BBQ Chicken',
      description: 'Курка, соус барбекю, цибуля, моцарела',
      price: 280,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
    },
    {
      name: 'Гавайська',
      title: 'Hawaiian',
      description: 'Шинка, ананас, моцарела',
      price: 260,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d48003cd-902c-4d9d-9f18-f86d11e3c1f7.jpg',
    },
    {
      name: 'Вегетаріанська',
      title: 'Vegetarian',
      description: 'Помідори, перець, гриби, оливки, моцарела',
      price: 240,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Чотири сири',
      title: 'Four Cheese',
      description: 'Моцарела, пармезан, горгонзола, фета',
      price: 300,
      category: 'cheese',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/b750f576-4a83-48e6-a283-5a8efb68c35d.jpg',
    },
    {
      name: 'Морська',
      title: 'Seafood',
      description: 'Креветки, мідії, кальмари, моцарела',
      price: 350,
      category: 'seafood',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/ec29465e-606b-4a04-a03e-da3940d37e0e.jpg',
    },
    {
      name: 'Діабло',
      title: 'Diablo',
      description: 'Пепероні, халапеньо, гострий соус, моцарела',
      price: 290,
      category: 'spicy',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
    },
    {
      name: 'Мексиканська',
      title: 'Mexican',
      description: 'Яловичина, квасоля, кукурудза, перець чилі',
      price: 310,
      category: 'spicy',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/6652fec1-04df-49d8-8744-232f1032c44b.jpg',
    },
    {
      name: 'Карбонара',
      title: 'Carbonara',
      description: 'Бекон, вершковий соус, пармезан, яйце',
      price: 295,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
    },
    {
      name: 'Грибна',
      title: 'Mushroom',
      description: 'Гриби, трюфельна олія, моцарела, пармезан',
      price: 270,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Капрічоза',
      title: 'Capricciosa',
      description: 'Шинка, гриби, артишоки, оливки',
      price: 285,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/6652fec1-04df-49d8-8744-232f1032c44b.jpg',
    },
    {
      name: 'Тоскана',
      title: 'Toscana',
      description: 'Салямі, помідори, базилік, моцарела',
      price: 275,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
    },
    {
      name: 'Прошуто',
      title: 'Prosciutto',
      description: 'Прошуто, руккола, пармезан, моцарела',
      price: 320,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
    },
    {
      name: 'Сицилійська',
      title: 'Sicilian',
      description: 'Анчоуси, каперси, оливки, помідори',
      price: 290,
      category: 'seafood',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/ec29465e-606b-4a04-a03e-da3940d37e0e.jpg',
    },
    {
      name: 'Песто',
      title: 'Pesto',
      description: 'Соус песто, помідори черрі, моцарела, кедрові горіхи',
      price: 280,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Техаська',
      title: 'Texas',
      description: 'Яловичина, бекон, цибуля, соус барбекю',
      price: 315,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
    },
  ];

  const pizzaStmt = db.prepare(`
    INSERT OR IGNORE INTO pizzas (name, title, description, price, category, image)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  newPizzas.forEach((pizza) => {
    pizzaStmt.run(
      pizza.name,
      pizza.title,
      pizza.description,
      pizza.price,
      pizza.category,
      pizza.image
    );
  });

  db.close();
  console.log('✅ Extended data seeded successfully!');
}

// Run if executed directly
seedExtendedData();
