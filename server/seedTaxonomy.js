
require("dotenv").config();
const mongoose = require("mongoose");
const Category = require("./models/Category");
const Brand = require("./models/Brand");
const Product = require("./models/Product");

const categories = [
  { name: "Men's Fashion", id: "men", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891" },
  { name: "Women's Fashion", id: "women", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { name: "Kids' Fashion", id: "kids", image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0" },
  { name: "Accessories", id: "accessories", image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48" },
  { name: "Footwear", id: "footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772" }
];

const brands = [
  { name: "Zara", id: "zara", image: "/brands/zara.jpg" },
  { name: "H&M", id: "h&m", image: "/brands/hm.png" },
  { name: "Nike", id: "nike", image: "/brands/nike.png" },
  { name: "Adidas", id: "adidas", image: "/brands/adidas.png" },
  { name: "Levi's", id: "levi", image: "/brands/levi.png" },
  { name: "Puma", id: "puma", image: "/brands/puma.png" },
  { name: "Gucci", id: "gucci", image: "/brands/gucci.png" },
  { name: "Versace", id: "versace", image: "/brands/versace.png" }
];

const products = [
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    title: "Nike Air Max 270",
    description: "Classic Nike Air Max with comfort and style.",
    category: "footwear",
    brand: "nike",
    price: 150, salePrice: 120, totalStock: 50, averageReview: 4.5,
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"], colors: ["Red", "Black", "White"]
  },
  {
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    title: "Classic Denim Jacket",
    description: "Timeless denim jacket for every occasion.",
    category: "men",
    brand: "levi",
    price: 80, salePrice: 60, totalStock: 40, averageReview: 4.0,
    sizes: ["S", "M", "L", "XL"], colors: ["Blue", "Black"]
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    title: "Summer Floral Dress",
    description: "Beautiful floral dress for summer days.",
    category: "women",
    brand: "h&m",
    price: 45, salePrice: 35, totalStock: 25, averageReview: 4.6,
    sizes: ["XS", "S", "M", "L"], colors: ["Pink", "Yellow"]
  },
  {
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800",
    title: "Formal Blazer",
    description: "Professional blazer for work or events.",
    category: "men",
    brand: "zara",
    price: 150, salePrice: 130, totalStock: 15, averageReview: 4.6,
    sizes: ["38", "40", "42", "44"], colors: ["Navy", "Black", "Charcoal"]
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB...");
    await Category.deleteMany({});
    await Brand.deleteMany({});
    await Product.deleteMany({});
    
    await Category.insertMany(categories);
    await Brand.insertMany(brands);
    await Product.insertMany(products);
    console.log("Seeded Categories, Brands, and Products successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}
seedDB();
