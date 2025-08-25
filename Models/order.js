const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const orderItemSchema = Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Listing",
    required: true,
  },
  title: String,
  price: Number,
  image: {
    url: String,
    filename: String,
  },
  quantity: Number,
  size: String,
});

const orderSchema = Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    default: "Processing", // or "Pending", "Shipped", etc.
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", orderSchema);
