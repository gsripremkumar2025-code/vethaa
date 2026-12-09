export const dairyCollectionImage = "/images/vethaa-cow.gif";
const categoryImages = {
  milk: "/images/milk.jpg",
  curd: "/images/curd.jpg",
  butter: "/images/butter.jpg",
  ghee: "/images/ghee.jpg",
  paneer: "/images/paneer.jpg",
  cheese: "/images/cheese.jpg",
  "ice-cream": "/images/ice-cream.jpg",
  "milk-products": "/images/sweets.jpg",
  buttermilk: "/images/buttermilk.jpg",
  "flavoured-milk": "/images/flavoured-milk.jpg",
};
export const categories = [
  { name: "Fresh Milk", slug: "milk", image: categoryImages.milk },
  { name: "Curd", slug: "curd", image: categoryImages.curd },
  { name: "Butter", slug: "butter", image: categoryImages.butter },
  { name: "Ghee", slug: "ghee", image: categoryImages.ghee },
  { name: "Paneer", slug: "paneer", image: categoryImages.paneer },
  { name: "Cheese", slug: "cheese", image: categoryImages.cheese },
  { name: "Ice Cream", slug: "ice-cream", image: categoryImages["ice-cream"] },
  { name: "Milk Products", slug: "milk-products", image: categoryImages["milk-products"] },
  { name: "Buttermilk", slug: "buttermilk", image: categoryImages.buttermilk },
  {
    name: "Flavoured Milk",
    slug: "flavoured-milk",
    image: categoryImages["flavoured-milk"],
  },
];
const rows = [
  ["farm-fresh-milk", "Farm Fresh Cow Milk", "milk", 60, 65, "500 ml", 4.9, 128],
  ["fresh-curd", "Fresh & Thick Curd", "curd", 45, 50, "500 g", 4.8, 96],
  ["pure-cow-ghee", "Pure Cow Ghee", "ghee", 320, 360, "500 ml", 4.9, 184],
  ["fresh-paneer", "Fresh Malai Paneer", "paneer", 90, 100, "200 g", 4.8, 112],
  ["full-cream-milk", "Full Cream Milk", "milk", 72, 80, "500 ml", 4.8, 104],
  ["toned-milk", "Daily Toned Milk", "milk", 52, 58, "500 ml", 4.7, 88],
  ["a2-cow-milk", "A2 Cow Milk", "milk", 95, 105, "500 ml", 4.9, 146],
  ["set-curd", "Natural Set Curd", "curd", 55, 60, "400 g", 4.7, 75],
  ["greek-yogurt", "Thick Greek Yogurt", "curd", 85, 95, "200 g", 4.8, 63],
  ["salted-butter", "Classic Salted Butter", "butter", 110, 125, "200 g", 4.8, 93],
  ["unsalted-butter", "Fresh Unsalted Butter", "butter", 115, 130, "200 g", 4.7, 69],
  ["cultured-ghee", "Traditional Cultured Ghee", "ghee", 410, 450, "500 ml", 4.9, 137],
  ["family-ghee", "Pure Ghee Family Jar", "ghee", 620, 700, "1 litre", 4.8, 88],
  ["family-paneer", "Fresh Paneer Family Pack", "paneer", 210, 240, "500 g", 4.8, 72],
  ["cheddar", "Classic Cheddar Cheese", "cheese", 145, 160, "200 g", 4.7, 81],
  ["mozzarella", "Creamy Mozzarella Cheese", "cheese", 165, 185, "200 g", 4.8, 98],
  ["buttermilk", "Refreshing Buttermilk", "buttermilk", 25, 30, "200 ml", 4.7, 121],
  ["spiced-buttermilk", "Traditional Spiced Buttermilk", "buttermilk", 30, 35, "200 ml", 4.8, 107],
  ["strawberry-milk", "Strawberry Flavoured Milk", "flavoured-milk", 40, 45, "200 ml", 4.7, 94],
  ["rose-milk", "Sweet Rose Milk", "flavoured-milk", 40, 45, "200 ml", 4.8, 89],
  ["vanilla-ice-cream", "Vanilla Bean Ice Cream", "ice-cream", 120, 140, "500 ml", 4.9, 115],
  ["vanilla-family", "Vanilla Ice Cream Family Tub", "ice-cream", 225, 260, "1 litre", 4.8, 80],
  ["milk-peda", "Traditional Milk Peda", "milk-products", 160, 180, "250 g", 4.9, 106],
  ["fresh-khoya", "Fresh Milk Khoya", "milk-products", 140, 155, "250 g", 4.7, 55],
];
const descriptions = {
  milk: "Fresh, creamy milk with a naturally rich taste. A nourishing start to your morning, perfect for coffee, tea and everyday cooking.",
  curd: "Smooth, naturally cultured curd with a deliciously thick texture. Enjoy it on its own, in refreshing raita or alongside a home-cooked meal.",
  butter:
    "Rich, creamy butter made for golden toast, delicious baking and comforting home cooking.",
  ghee: "Golden, aromatic ghee with a rich traditional flavour. A little spoonful brings warmth to every meal.",
  paneer:
    "Soft, fresh paneer with a creamy texture. Perfect for curries, grilling and protein-rich everyday meals.",
  cheese: "Deliciously creamy cheese for sandwiches, snacks and your favourite family recipes.",
  buttermilk: "Light, refreshing buttermilk for a cooling break throughout the day. Serve chilled.",
  "flavoured-milk":
    "A sweet, refreshing milk treat with a delicate fruity flavour. Best enjoyed chilled.",
  "ice-cream":
    "Creamy vanilla ice cream with a smooth, indulgent finish. A little happiness in every scoop.",
  "milk-products": "A delicious dairy favourite made with rich milk and traditional care.",
};
export const products = rows.map(
  ([id, name, category, price, originalPrice, size, rating, reviews], i) => ({
    id,
    name,
    category,
    price,
    originalPrice,
    size,
    rating,
    reviews,
    image: categories.find((c) => c.slug === category)?.image ?? categoryImages.milk,
    description: descriptions[category],
    available: true,
    badge: i === 0 ? "Best Seller" : i === 2 ? "100% Pure" : i < 4 ? "Fresh Daily" : null,
    sizes: [size],
    popularity: reviews,
  }),
);
export const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
export const findProduct = (id) => products.find((p) => p.id === id);
