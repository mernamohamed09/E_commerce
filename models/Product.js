const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    // number not string
    type: Number,
    required: true,
  },
  category: {
    type: String,
    default: "General",
  },
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;