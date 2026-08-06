const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  {
    title: "Multi-Pocket Utility Cargo Pants - Olive",
    description: "Premium utility cargo pants featuring a multi-pocket tactical layout. Loose and comfortable streetwear fit, highly featured on our Instagram.",
    category: "men",
    brand: "puma",
    price: 1499,
    salePrice: 899,
    totalStock: 80,
    averageReview: 4.8,
    sizes: ["30", "32", "34", "36"],
    colors: ["Olive", "Cream", "Black"],
    image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800&q=80"
  },
  {
    title: "Metallic Butterfly Geometric Print Shirt",
    description: "Our signature dark aesthetic shirt featuring a striking metallic silver geometric butterfly print on the chest. A bold statement piece for any occasion.",
    category: "men",
    brand: "zara",
    price: 1899,
    salePrice: 1299,
    totalStock: 45,
    averageReview: 5.0,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Burgundy", "Black", "Dark Grey"],
    image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80"
  },
  {
    title: "Vertical Stripe Zipper Knit Polo",
    description: "Retro-inspired vertical striped knit polo with a modern quarter-zip collar. Features rich stripes in brown, beige, and white. Extremely soft heavy-knit material.",
    category: "men",
    brand: "hm",
    price: 2199,
    salePrice: 1499,
    totalStock: 60,
    averageReview: 4.9,
    sizes: ["M", "L", "XL"],
    colors: ["Beige/Brown", "Black/Grey"],
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80"
  },
  {
    title: "DENIM CLUB Graphic Oversized Tee",
    description: "Heavyweight drop-shoulder white graphic t-shirt featuring the 'DENIM CLUB' print. Perfect relaxed loungewear and casual streetwear.",
    category: "men",
    brand: "levi",
    price: 999,
    salePrice: 699,
    totalStock: 100,
    averageReview: 4.6,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["White", "Black"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"
  },
  {
    title: "Sleeveless Gym/Streetwear Vest Hoodie",
    description: "Grey sleeveless hoodie with elongated drawstrings. Designed for a raw, athletic look that perfectly transitions from the gym to the street.",
    category: "men",
    brand: "nike",
    price: 1299,
    salePrice: 899,
    totalStock: 50,
    averageReview: 4.7,
    sizes: ["M", "L", "XL"],
    colors: ["Grey", "Black"],
    image: "https://images.unsplash.com/photo-1608228076615-5e60824b22c3?w=800&q=80"
  },
  {
    title: "Bacca Bucci Collaboration Lifestyle Sneakers",
    description: "Exclusive Bacca Bucci collaboration sneakers. Featuring a chunky, modern silhouette in a clean white/beige colorway for everyday wear.",
    category: "accessories",
    brand: "nike",
    price: 3499,
    salePrice: 2299,
    totalStock: 30,
    averageReview: 4.9,
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    colors: ["White/Beige", "Grey", "Black"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
  }
];

mongoose.connect(process.env.MONGODB_URL).then(async () => {
  console.log('Connected to DB');
  await Product.insertMany(products);
  console.log('Successfully seeded database with highly accurate Instagram data!');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
