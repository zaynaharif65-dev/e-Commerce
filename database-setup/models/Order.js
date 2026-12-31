const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: String,

  customerName: String,
  phone: String,
  address: String,
  city: String,
  postalCode: String,

  products: [
    {
      product: String,
      title: String,
      image: String,
      price: Number,
      quantity: Number
    }
  ],

  totalPrice: Number,

  paymentMethod: String,

  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Order", orderSchema);