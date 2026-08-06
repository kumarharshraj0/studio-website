const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    title: "Premium Korean Fit Trousers - Black",
    description: "The signature Modish Wear Korean fit trousers. Flowy, comfortable, and perfectly tailored for the modern streetwear aesthetic. A must-have as seen on our Instagram.",
    category: "men",
    brand: "zara", 
    price: 1899,
    salePrice: 1299,
    totalStock: 50,
    averageReview: 4.8,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"],
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80"
  },
  {
    title: "Oversized Boxy Fit Printed Shirt",
    description: "Relaxed boxy fit shirt with an abstract back print. Drop shoulders and premium cotton blend for the ultimate casual look. Highly requested on our page.",
    category: "men",
    brand: "hm",
    price: 1499,
    salePrice: 999,
    totalStock: 35,
    averageReview: 4.9,
    sizes: ["M", "L", "XL"],
    colors: ["White", "Beige"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e32f6b717?w=800&q=80"
  },
  {
    title: "Classic Formal Textured Blazer",
    description: "Sharp, elegant, and ready for any occasion. This textured blazer is perfect for weddings and formal events. Premium inner lining for maximum comfort.",
    category: "men",
    brand: "zara",
    price: 4999,
    salePrice: 3499,
    totalStock: 15,
    averageReview: 5.0,
    sizes: ["38", "40", "42"],
    colors: ["Navy", "Charcoal"],
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80"
  },
  {
    title: "Baggy Streetwear Cargo Pants",
    description: "Multi-pocket tactical cargo pants with an adjustable hem. Heavyweight fabric ensures durability while maintaining a loose, trendy silhouette.",
    category: "men",
    brand: "puma",
    price: 2499,
    salePrice: 1799,
    totalStock: 40,
    averageReview: 4.7,
    sizes: ["30", "32", "34", "36"],
    colors: ["Olive", "Black"],
    image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800&q=80"
  },
  {
    title: "Vintage Washed Denim Jacket",
    description: "A timeless classic. This vintage washed denim jacket features a slightly oversized fit, perfect for layering over your favorite tees.",
    category: "men",
    brand: "levi",
    price: 2999,
    salePrice: 2199,
    totalStock: 25,
    averageReview: 4.6,
    sizes: ["M", "L", "XL"],
    colors: ["Blue", "Black"],
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80"
  },
  {
    title: "Knit Polo T-Shirt",
    description: "Elevate your casual wear with this premium knit polo. Soft, breathable, and features a retro-inspired collar design.",
    category: "men",
    brand: "zara",
    price: 1299,
    salePrice: 899,
    totalStock: 60,
    averageReview: 4.9,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Cream"],
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80"
  }
];

mongoose.connect(process.env.MONGODB_URL).then(async () => {
  console.log('Connected to DB');
  await Product.insertMany(products);
  console.log('Successfully seeded database with Modish Wear Instagram-style products!');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
