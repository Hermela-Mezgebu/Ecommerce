const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  category: String,
  brand: String,
  price: { type: Number, required: true },
  countInStock: { type: Number, required: true },
  image: String,
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);