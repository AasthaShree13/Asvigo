const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema(
  {
    foods: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
      },
    ],
    paymentMode: {
      type: String,
      default: 'COD',
    },
    paymentStatus: {
      type: String,
      default: "pending",
    },
    razorpayOrderId: {
      type: String,
    },
    razorpayPaymentId: {
      type: String
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resturant",
      required: true
    },
    status: {
      type: String,
      enum: ["placed", "preparing", "prepared", "accepted", "on the way", "delivered"],
      default: "placed",
    },
    total: {
      type: Number,
    },
    driver: {
      type: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("order", orderSchema);
