const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  image: String,
  title: String,
  description: String,
  price: Number,
  category: String,
  subCategory: String,
  brand: String,
  discount: String,
  quantity: String
});

module.exports = mongoose.model("Product", productSchema);