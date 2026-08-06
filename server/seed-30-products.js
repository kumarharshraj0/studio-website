const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const categories = ["cargo", "shirts", "knitwear", "denim", "footwear"];
const brands = ["modish", "baccabucci", "denimclub", "imported"];

const products = [
  // CARGO (6 items)
  { title: "Multi-Pocket Utility Cargo Pants - Olive", category: "cargo", brand: "modish", price: 1499, salePrice: 899, image: "https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=800&q=80" },
  { title: "Loose Fit Streetwear Cargo - Black", category: "cargo", brand: "imported", price: 1599, salePrice: 999, image: "https://plus.unsplash.com/premium_photo-1673356301535-224a0f16f5c4?w=800&q=80" },
  { title: "Heavyweight Cotton Cargo - Beige", category: "cargo", brand: "modish", price: 1899, salePrice: 1299, image: "https://images.unsplash.com/photo-1542272201-b1ca555f8505?w=800&q=80" },
  { title: "Tactical Techwear Cargo - Grey", category: "cargo", brand: "imported", price: 2199, salePrice: 1499, image: "https://images.unsplash.com/photo-1604169724024-5d51e70e30d1?w=800&q=80" },
  { title: "Relaxed Fit Cargo Joggers - Navy", category: "cargo", brand: "denimclub", price: 1299, salePrice: 799, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&q=80" },
  { title: "Premium Six-Pocket Cargo - Khaki", category: "cargo", brand: "modish", price: 1699, salePrice: 1099, image: "https://images.unsplash.com/photo-1621077755694-8cefb1cc0dc1?w=800&q=80" },

  // SHIRTS (8 items)
  { title: "Metallic Butterfly Geometric Print Shirt", category: "shirts", brand: "imported", price: 1899, salePrice: 1299, image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=800&q=80" },
  { title: "Oversized Boxy Fit Abstract Shirt", category: "shirts", brand: "modish", price: 1499, salePrice: 999, image: "https://images.unsplash.com/photo-1596755094514-f87e32f6b717?w=800&q=80" },
  { title: "Classic Formal Textured Blazer", category: "shirts", brand: "modish", price: 4999, salePrice: 3499, image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80" },
  { title: "Relaxed Linen Blend Shirt - White", category: "shirts", brand: "imported", price: 1299, salePrice: 899, image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&q=80" },
  { title: "Casual Checked Flannel Shirt", category: "shirts", brand: "denimclub", price: 1199, salePrice: 799, image: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?w=800&q=80" },
  { title: "Satin Finish Party Wear Shirt - Maroon", category: "shirts", brand: "modish", price: 2199, salePrice: 1499, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&q=80" },
  { title: "Vintage Washed Oversized Shirt - Charcoal", category: "shirts", brand: "imported", price: 1599, salePrice: 1099, image: "https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=800&q=80" },
  { title: "Striped Cotton Resort Shirt", category: "shirts", brand: "modish", price: 1399, salePrice: 899, image: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=800&q=80" },

  // KNITWEAR (6 items)
  { title: "Vertical Stripe Zipper Knit Polo", category: "knitwear", brand: "imported", price: 2199, salePrice: 1499, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80" },
  { title: "Chunky Cable Knit Sweater - Cream", category: "knitwear", brand: "modish", price: 2499, salePrice: 1699, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80" },
  { title: "Textured Knit Cardigan - Black", category: "knitwear", brand: "imported", price: 1999, salePrice: 1299, image: "https://images.unsplash.com/photo-1434389678241-7640f1a4e2bd?w=800&q=80" },
  { title: "Geometric Pattern Zipper Cardigan", category: "knitwear", brand: "modish", price: 2299, salePrice: 1599, image: "https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?w=800&q=80" },
  { title: "Ribbed Turtleneck Sweater - Dark Grey", category: "knitwear", brand: "imported", price: 1799, salePrice: 1199, image: "https://images.unsplash.com/photo-1629851410712-40f4dc3090dd?w=800&q=80" },
  { title: "Premium Wool Blend V-Neck Knit", category: "knitwear", brand: "modish", price: 2599, salePrice: 1799, image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=800&q=80" },

  // DENIM (6 items)
  { title: "DENIM CLUB Graphic Oversized Tee", category: "denim", brand: "denimclub", price: 999, salePrice: 699, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80" },
  { title: "Vintage Washed Denim Jacket", category: "denim", brand: "denimclub", price: 2999, salePrice: 2199, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80" },
  { title: "Straight Fit Korean Denim Jeans - Light Blue", category: "denim", brand: "modish", price: 1899, salePrice: 1299, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80" },
  { title: "Baggy Streetwear Jeans - Charcoal Black", category: "denim", brand: "imported", price: 2199, salePrice: 1499, image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=80" },
  { title: "Ripped Knee Slim Fit Denim", category: "denim", brand: "denimclub", price: 1699, salePrice: 1199, image: "https://images.unsplash.com/photo-1525994273398-90cb06d50ff9?w=800&q=80" },
  { title: "Classic Raw Selvedge Denim", category: "denim", brand: "modish", price: 2499, salePrice: 1899, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80" },

  // FOOTWEAR (6 items)
  { title: "Bacca Bucci Lifestyle Sneakers - White/Beige", category: "footwear", brand: "baccabucci", price: 3499, salePrice: 2299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" },
  { title: "Bacca Bucci Chunky Sole Trainers - Black", category: "footwear", brand: "baccabucci", price: 3999, salePrice: 2599, image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80" },
  { title: "Premium Leather Casual Loafers", category: "footwear", brand: "imported", price: 2999, salePrice: 1999, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&q=80" },
  { title: "Streetwear High-Top Sneakers - Grey", category: "footwear", brand: "imported", price: 3299, salePrice: 2199, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80" },
  { title: "Bacca Bucci Running Shoes - Navy", category: "footwear", brand: "baccabucci", price: 2799, salePrice: 1899, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80" },
  { title: "Minimalist White Classic Sneakers", category: "footwear", brand: "modish", price: 1999, salePrice: 1299, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80" }
].map((p) => ({
  ...p,
  description: `Experience the finest quality with this ${p.title}. Specially sourced and tailored to perfection for the Modish Wear aesthetic. Featuring premium materials and unmatched comfort.`,
  totalStock: Math.floor(Math.random() * 50) + 10,
  averageReview: (Math.random() * (5.0 - 4.2) + 4.2).toFixed(1),
  sizes: ["S", "M", "L", "XL", "XXL"].slice(Math.floor(Math.random() * 2), Math.floor(Math.random() * 2) + 4),
  colors: ["Black", "White", "Grey", "Navy", "Olive"].slice(Math.floor(Math.random() * 2), Math.floor(Math.random() * 2) + 3)
}));

mongoose.connect(process.env.MONGODB_URL).then(async () => {
  console.log('Connected to DB');
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Successfully seeded 30+ products into DB!');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
