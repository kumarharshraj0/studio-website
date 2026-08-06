require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    title: "Nike Air Max 270",
    description: "Classic Nike Air Max with comfort and style.",
    category: "footwear",
    brand: "nike",
    price: 150,
    salePrice: 120,
    totalStock: 50,
    averageReview: 4.5,
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    colors: ["Red", "Black", "White"]
  },
  {
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
    title: "Classic Denim Jacket",
    description: "Timeless denim jacket for every occasion.",
    category: "men",
    brand: "levi",
    price: 80,
    salePrice: 60,
    totalStock: 40,
    averageReview: 4.0,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Black"]
  },
  {
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800",
    title: "Casual Cotton T-Shirt",
    description: "Soft and breathable cotton t-shirt.",
    category: "men",
    brand: "zara",
    price: 25,
    salePrice: 20,
    totalStock: 100,
    averageReview: 4.3,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Grey", "Navy"]
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    title: "Summer Floral Dress",
    description: "Beautiful floral dress for summer days.",
    category: "women",
    brand: "h&m",
    price: 45,
    salePrice: 35,
    totalStock: 25,
    averageReview: 4.6,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink", "Yellow"]
  },
  {
    image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=800",
    title: "Casual Hoodie",
    description: "Warm and cozy hoodie for daily wear.",
    category: "men",
    brand: "adidas",
    price: 55,
    salePrice: 45,
    totalStock: 60,
    averageReview: 4.1,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Black", "Red"]
  },
  {
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac50?auto=format&fit=crop&q=80&w=800",
    title: "Women's Skinny Jeans",
    description: "Stylish skinny jeans with a perfect fit.",
    category: "women",
    brand: "levi",
    price: 70,
    salePrice: 55,
    totalStock: 45,
    averageReview: 4.5,
    sizes: ["26", "28", "30", "32"],
    colors: ["Blue", "Black"]
  },
  {
    image: "https://images.unsplash.com/photo-1519706332585-463bdd2c6324?auto=format&fit=crop&q=80&w=800",
    title: "Elegant Evening Gown",
    description: "Stunning gown for special occasions.",
    category: "women",
    brand: "zara",
    price: 250,
    salePrice: 200,
    totalStock: 10,
    averageReview: 4.9,
    sizes: ["S", "M", "L"],
    colors: ["Black", "Red", "Emerald"]
  },
  {
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    title: "Running Shorts",
    description: "Lightweight shorts for your daily run.",
    category: "men",
    brand: "puma",
    price: 30,
    salePrice: 25,
    totalStock: 90,
    averageReview: 4.2,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey"]
  },
  {
    image: "https://images.unsplash.com/photo-1520006403993-47101918ce60?auto=format&fit=crop&q=80&w=800",
    title: "Knit Sweater",
    description: "Soft knit sweater for chilly evenings.",
    category: "women",
    brand: "h&m",
    price: 50,
    salePrice: 40,
    totalStock: 40,
    averageReview: 4.3,
    sizes: ["S", "M", "L"],
    colors: ["Cream", "Beige", "Grey"]
  },
  {
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=800",
    title: "Formal Blazer",
    description: "Professional blazer for work or events.",
    category: "men",
    brand: "zara",
    price: 150,
    salePrice: 130,
    totalStock: 15,
    averageReview: 4.6,
    sizes: ["38", "40", "42", "44"],
    colors: ["Navy", "Black", "Charcoal"]
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB...");

    // Clear existing products
    await Product.deleteMany({});
    console.log("Cleared existing products.");

    await Product.insertMany(products);
    console.log(`${products.length} dummy products inserted successfully!`);

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDB();
