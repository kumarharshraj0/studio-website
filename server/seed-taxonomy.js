const mongoose = require('mongoose');
require('dotenv').config();

const categorySchema = new mongoose.Schema({ name: String, id: String }, { timestamps: true });
const brandSchema = new mongoose.Schema({ name: String, id: String }, { timestamps: true });

const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);
const Brand = mongoose.models.Brand || mongoose.model("Brand", brandSchema);

const categories = [
  { id: "cargo", name: "Cargo & Utility" },
  { id: "shirts", name: "Shirts & Polos" },
  { id: "knitwear", name: "Knitwear" },
  { id: "denim", name: "Jeans & Denim" },
  { id: "footwear", name: "Footwear" },
];

const brands = [
  { id: "modish", name: "Modish Wear" },
  { id: "baccabucci", name: "Bacca Bucci" },
  { id: "denimclub", name: "Denim Club" },
  { id: "imported", name: "Imported Premium" },
  { id: "zara", name: "Zara" },
  { id: "hm", name: "H&M" },
];

mongoose.connect(process.env.MONGODB_URL).then(async () => {
  console.log('Connected to DB');
  
  await Category.deleteMany({});
  await Brand.deleteMany({});
  console.log('Cleared old taxonomy');
  
  await Category.insertMany(categories);
  await Brand.insertMany(brands);
  console.log('Successfully re-seeded database with new categories and brands!');
  
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
