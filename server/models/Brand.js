
const mongoose = require("mongoose");
const BrandSchema = new mongoose.Schema({ name: String, id: { type: String, unique: true }, image: String }, { timestamps: true });
module.exports = mongoose.model("Brand", BrandSchema);
