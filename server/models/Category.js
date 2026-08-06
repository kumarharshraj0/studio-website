
const mongoose = require("mongoose");
const CategorySchema = new mongoose.Schema({ name: String, id: { type: String, unique: true }, image: String }, { timestamps: true });
module.exports = mongoose.model("Category", CategorySchema);
