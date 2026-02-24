import Database from 'better-sqlite3';
import path from 'path';

export function cleanAndSeedData() {
  const dbPath = path.join(process.cwd(), 'database.db');
  const db = new Database(dbPath);

  // Add discount column to pizzas if it doesn't exist
  try {
    db.exec(`ALTER TABLE pizzas ADD COLUMN discount INTEGER DEFAULT 0`);
  } catch (e) {
    // Column already exists
  }

  // Clear existing pizzas
  db.exec(`DELETE FROM pizzas`);
  db.exec(`DELETE FROM sqlite_sequence WHERE name='pizzas'`);

  // Seed unique pizzas with discounts
  const pizzas = [
    {
      name: 'Маргарита',
      title: 'Margherita',
      description: 'Томатний соус, моцарела, базилік',
      price: 220,
      discount: 0,
      category: 'classic',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
    },
    {
      name: 'Пепероні',
      title: 'Pepperoni',
      description: 'Пепероні, моцарела, томатний соус',
      price: 260,
      discount: 15,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
    },
    {
      name: 'Чотири сири',
      title: 'Four Cheese',
      description: 'Моцарела, пармезан, горгонзола, фета',
      price: 300,
      discount: 10,
      category: 'cheese',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/b750f576-4a83-48e6-a283-5a8efb68c35d.jpg',
    },
    {
      name: 'Гавайська',
      title: 'Hawaiian',
      description: 'Шинка, ананас, моцарела',
      price: 270,
      discount: 0,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d48003cd-902c-4d9d-9f18-f86d11e3c1f7.jpg',
    },
    {
      name: 'Барбекю',
      title: 'BBQ Chicken',
      description: 'Курка, соус барбекю, цибуля, моцарела',
      price: 290,
      discount: 20,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
    },
    {
      name: 'Вегетаріанська',
      title: 'Vegetarian',
      description: 'Помідори, перець, гриби, оливки, моцарела',
      price: 240,
      discount: 0,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Діабло',
      title: 'Diablo',
      description: 'Пепероні, халапеньо, гострий соус, моцарела',
      price: 280,
      discount: 0,
      category: 'spicy',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/d2e337e9-e07a-4199-9cc1-501cc44cb8f8.jpg',
    },
    {
      name: 'Морська',
      title: 'Seafood',
      description: 'Креветки, мідії, кальмари, моцарела',
      price: 350,
      discount: 0,
      category: 'seafood',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/ec29465e-606b-4a04-a03e-da3940d37e0e.jpg',
    },
    {
      name: 'Мексиканська',
      title: 'Mexican',
      description: 'Яловичина, квасоля, кукурудза, перець чилі',
      price: 310,
      discount: 10,
      category: 'spicy',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/6652fec1-04df-49d8-8744-232f1032c44b.jpg',
    },
    {
      name: 'Карбонара',
      title: 'Carbonara',
      description: 'Бекон, вершковий соус, пармезан, яйце',
      price: 295,
      discount: 0,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
    },
    {
      name: 'Грибна',
      title: 'Mushroom',
      description: 'Гриби, трюфельна олія, моцарела, пармезан',
      price: 270,
      discount: 0,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Капрічоза',
      title: 'Capricciosa',
      description: 'Шинка, гриби, артишоки, оливки',
      price: 285,
      discount: 0,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/6652fec1-04df-49d8-8744-232f1032c44b.jpg',
    },
    {
      name: 'Прошуто',
      title: 'Prosciutto',
      description: 'Прошуто, руккола, пармезан, моцарела',
      price: 320,
      discount: 0,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/2ffc31bb-132c-4c99-b894-53f7107a1441.jpg',
    },
    {
      name: 'Сицилійська',
      title: 'Sicilian',
      description: 'Анчоуси, каперси, оливки, помідори',
      price: 290,
      discount: 0,
      category: 'seafood',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/ec29465e-606b-4a04-a03e-da3940d37e0e.jpg',
    },
    {
      name: 'Песто',
      title: 'Pesto',
      description: 'Соус песто, помідори черрі, моцарела, кедрові горіхи',
      price: 280,
      discount: 0,
      category: 'vegetarian',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/30367198-f3bd-44ed-9314-6f717960da07.jpg',
    },
    {
      name: 'Техаська',
      title: 'Texas',
      description: 'Яловичина, бекон, цибуля, соус барбекю',
      price: 315,
      discount: 0,
      category: 'meat',
      image: 'https://dodopizza-a.akamaihd.net/static/Img/Products/Pizza/ru-RU/af553bf5-3887-4501-b88e-8f0f55229429.jpg',
    },
  ];

  const pizzaStmt = db.prepare(`
    INSERT INTO pizzas (name, title, description, price, discount, category, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  pizzas.forEach((pizza) => {
    pizzaStmt.run(
      pizza.name,
      pizza.title,
      pizza.description,
      pizza.price,
      pizza.discount,
      pizza.category,
      pizza.image
    );
  });

  db.close();
  console.log('✅ Database cleaned and seeded with unique pizzas!');
}

// Run
cleanAndSeedData();
