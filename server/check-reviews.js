require("dotenv").config();
const mongoose = require("mongoose");
const ProductReview = require("./models/Review");
const Product = require("./models/Product");

async function checkReviews() {
  await mongoose.connect(process.env.MONGODB_URL);
  console.log("Connected to MongoDB");

  const reviews = await ProductReview.find({});
  console.log("Total Reviews in DB:", reviews.length);
  if (reviews.length > 0) {
    console.log("Sample Review:", reviews[0]);
  }

  const productsWithReviews = await Product.find({ averageReview: { $gt: 0 } });
  console.log("Products with averageReview > 0:", productsWithReviews.length);
  if (productsWithReviews.length > 0) {
     console.log("Sample Product with rating:", productsWithReviews[0]._id, productsWithReviews[0].title, productsWithReviews[0].averageReview);
     const prodId = productsWithReviews[0]._id.toString();
     const actualReviews = await ProductReview.find({ productId: prodId });
     console.log(`Actual reviews for product ${prodId}:`, actualReviews.length);
  }

  await mongoose.disconnect();
}

checkReviews();
