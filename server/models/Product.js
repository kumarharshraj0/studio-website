const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    image: String,
    images: [
      {
        url: String,
        color: String,
      },
    ],
    title: { type: String, index: true },
    description: String,
    category: { type: String, index: true },
    brand: { type: String, index: true },
    price: { type: Number, index: true },
    salePrice: { type: Number, index: true },
    totalStock: Number,
    averageReview: Number,
    sizes: [String],
    colors: [String],
  },
  { timestamps: true }
);

// Text index for full-text search
ProductSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Product", ProductSchema);

