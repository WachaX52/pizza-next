import db from './index.js';

db.prepare("DELETE FROM pizzas").run();

const pizzas = [
  {
    name: "Маргарита",
    title: "Класична",
    description: "Томатний соус, моцарела, базилік",
    price: 150,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca",
    category: "vegetarian",
  },
  {
    name: "Пепероні",
    title: "Гостра",
    description: "Пепероні, моцарела, томатний соус",
    price: 180,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e",
    category: "meat",
  },
  {
    name: "4 Сири",
    title: "Сирна насолода",
    description: "Моцарела, дор блю, пармезан, гауда",
    price: 200,
    image: "https://images.unsplash.com/photo-1548365328-9f547fb0953f",
    category: "cheese",
  },
  {
    name: "Гавайська",
    title: "Солодко-солона",
    description: "Курка, ананас, моцарела, соус",
    price: 190,
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65",
    category: "meat",
  },
  {
    name: "Барбекю",
    title: "Димна",
    description: "Соус BBQ, бекон, курка, червона цибуля",
    price: 220,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e",
    category: "meat",
  },
  {
    name: "Вегетаріанська",
    title: "Легка",
    description: "Перець, гриби, оливки, томати",
    price: 170,
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212",
    category: "vegetarian",
  },
  {
    name: "Диябло",
    title: "Екстра гостра",
    description: "Гостра салямі, перець чилі, соус",
    price: 230,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    category: "meat",
  },
  {
    name: "Морська",
    title: "З морепродуктами",
    description: "Креветки, мідії, моцарела, вершковий соус",
    price: 260,
    image: "https://images.unsplash.com/photo-1601924582971-bc3b0e0a6b62",
    category: "seafood",
  },
];

const insert = db.prepare(`
  INSERT INTO pizzas (name, title, description, price, image, category)
  VALUES (@name, @title, @description, @price, @image, @category)
`);

for (const pizza of pizzas) {
  insert.run(pizza);
}

console.log("Піци додані в БД");

