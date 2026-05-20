import { getDb, initDb } from './index';

/**
 * Seed database with initial data
 */
export function seedDatabase() {
  // Initialize schema first
  initDb();

  const db = getDb();

  // Clear existing data
  db.exec(`DELETE FROM pizzas`);
  db.exec(`DELETE FROM drinks`);
  db.exec(`DELETE FROM promotions`);
  db.exec(`DELETE FROM sqlite_sequence WHERE name IN ('pizzas', 'drinks', 'promotions')`);

  // Seed pizzas
  const pizzas = [
    {
      name: 'Маргарита',
      title: 'Margherita',
      description: 'Томатний соус, моцарела, базилік',
      price: 220,
      discount: 0,
      category: 'classic',
      image: 'https://media.dodostatic.net/image/r:292x292/0198bf3d788b78d491891a6da5e94bf1.avif',
    },
    {
      name: 'Пепероні',
      title: 'Pepperoni',
      description: 'Пепероні, моцарела, томатний соус',
      price: 260,
      discount: 15,
      category: 'meat',
      image: 'https://media.dodostatic.net/image/r:292x292/0198bf39dda97082912be8d1f3f2b233.avif',
    },
    {
      name: 'Чотири сири',
      title: 'Four Cheese',
      description: 'Моцарела, пармезан, горгонзола, фета',
      price: 300,
      discount: 10,
      category: 'cheese',
      image: 'https://media.dodostatic.net/image/r:292x292/019a109fe01672189d029a725ba99705.avif',
    },
    {
      name: 'Гавайська',
      title: 'Hawaiian',
      description: 'Шинка, ананас, моцарела',
      price: 270,
      discount: 0,
      category: 'meat',
      image: 'https://media.dodostatic.net/image/r:292x292/0198bf530345746e98039478001d5108.avif',
    },
    {
      name: 'Барбекю',
      title: 'BBQ Chicken',
      description: 'Курка, соус барбекю, цибуля, моцарела',
      price: 290,
      discount: 20,
      category: 'meat',
      image: 'https://media.dodostatic.net/image/r:292x292/0198bf2cc87a79baa946c53b634615f4.avif',
    },
    {
      name: 'Діабло',
      title: 'Diablo',
      description: 'Пепероні, халапеньо, гострий соус, моцарела',
      price: 280,
      discount: 0,
      category: 'spicy',
      image: 'https://media.dodostatic.net/image/r:233x233/0198bf439a007604880d0231be87cd3e.avif',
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
      image: 'https://media.dodostatic.net/image/r:292x292/0198bf2b03447079941f2d5ac6e986a9.avif',
    },
    {
      name: 'Грибна',
      title: 'Mushroom',
      description: 'Гриби, трюфельна олія, моцарела, пармезан',
      price: 270,
      discount: 0,
      category: 'vegetarian',
      image: 'https://media.dodostatic.net/image/r:233x233/0198bf29e76179b88bdbf2ec5527bba3.avif',
    },
    {
      name: 'Капрічоза',
      title: 'Capricciosa',
      description: 'Шинка, гриби, артишоки, оливки',
      price: 285,
      discount: 0,
      category: 'meat',
      image: 'https://prontopizza.ua/chernivtsi/wp-content/uploads/sites/10/2025/02/kaprichoza-kopiya-500x500.webp',
    },
    {
      name: 'Прошуто',
      title: 'Prosciutto',
      description: 'Прошуто, руккола, пармезан, моцарела',
      price: 320,
      discount: 0,
      category: 'meat',
      image: 'https://pablito.com.ua/wp-content/uploads/2021/03/Picca_sait_Proshutto-1-1.jpg',
    },
    {
      name: 'Сицилійська',
      title: 'Sicilian',
      description: 'Анчоуси, каперси, оливки, помідори',
      price: 290,
      discount: 0,
      category: 'seafood',
      image: 'https://pizza-italy.com.ua/406-tm_large_default/picca-siciliya.jpg',
    },
    {
      name: 'Песто',
      title: 'Pesto',
      description: 'Соус песто, помідори черрі, моцарела, кедрові горіхи',
      price: 280,
      discount: 0,
      category: 'vegetarian',
      image: 'https://media.dodostatic.net/image/r:292x292/019a8aaa69cc7601b28736b1ebe7fc25.avif',
    },
    {
      name: 'Техаська',
      title: 'Texas',
      description: 'Яловичина, бекон, цибуля, соус барбекю',
      price: 315,
      discount: 0,
      category: 'meat',
      image: 'https://bulkahimki.ru/userfls/shop/large/261_pitstsa-tekhasskaya.jpg',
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

  // Seed drinks
  const drinks = [
    {
      name: 'Coca-Cola',
      description: 'Класична кола',
      price: 45,
      image: 'https://mrfood.com.ua/wp-content/uploads/2021/10/kola-05.jpg',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Fanta Orange',
      description: 'Апельсиновий напій',
      price: 45,
      image: 'https://frankivskyygroup.com.ua/wp-content/uploads/2024/07/fanta.png',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Sprite',
      description: 'Лимонно-лаймовий напій',
      price: 45,
      image: 'https://images.prom.ua/6590832439_w640_h640_gazirovka-sprite-500ml.jpg',
      volume: '0.5L',
      category: 'газировка',
    },
    {
      name: 'Апельсиновий сік',
      description: 'Свіжовичавлений апельсиновий сік',
      price: 60,
      image: 'https://s7d1.scene7.com/is/image/mcdonalds/McD_Juice_Orange_450ml_v2:nutrition-calculator-tile?wid=822&hei=822&dpr=off',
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
      image: 'https://www.papirus.com.ua/img/goods/91336.jpg',
      volume: '0.5L',
      category: 'вода',
    },
    {
      name: 'Вода негазована',
      description: 'Чиста питна вода',
      price: 25,
      image: 'https://www.papirus.com.ua/img/goods/97638.jpg',
      volume: '0.5L',
      category: 'вода',
    },
    {
      name: 'Red Bull',
      description: 'Енергетичний напій',
      price: 70,
      image: 'https://image.maudau.com.ua/webp/size/xl/products/b6/ca/83/b6ca839b9c5031a44b83fb2c03d90b88.jpg',
      volume: '0.25L',
      category: 'енергетики',
    },
    {
      name: 'Лимонад домашній',
      description: 'Освіжаючий домашній лимонад',
      price: 50,
      image: 'https://img.freepik.com/premium-photo/fresh-homemade-lemonade-with-mint-straw-iced-glass-white-background_270941-142.jpg',
      volume: '0.4L',
      category: 'лимонади',
    },
    {
      name: 'Холодний чай',
      description: 'Холодний чай з лимоном',
      price: 40,
      image: 'https://donerking.com.ua/wp-content/uploads/2022/11/Fiu-ty-05-500kh400.png',
      volume: '0.5L',
      category: 'чай',
    },
  ];

  const drinkStmt = db.prepare(`
    INSERT INTO drinks (name, description, price, image, volume, category)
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

  console.log('✅ Database seeded successfully!');
  console.log(`   - ${pizzas.length} pizzas`);
  console.log(`   - ${drinks.length} drinks`);
}

// Run if executed directly
seedDatabase();
