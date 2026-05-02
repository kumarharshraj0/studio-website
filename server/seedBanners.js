require("dotenv").config();
const mongoose = require("mongoose");
const Feature = require("./models/Feature");

const banners = [
  {
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600",
  },
  {
    image: "https://images.unsplash.com/photo-1441984969813-91c795094f10?auto=format&fit=crop&q=80&w=1600",
  },
  {
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1600",
  },
];

async function seedBanners() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB...");

    await Feature.deleteMany({});
    console.log("Cleared existing banners.");

    await Feature.insertMany(banners);
    console.log("3 hero banners inserted successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding banners:", error);
    process.exit(1);
  }
}

seedBanners();
