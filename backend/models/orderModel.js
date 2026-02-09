const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        name: String,
        price: Number,
        cartQty: Number,
        image: String,
      },
    ],

    totalPrice: {
      type: Number,
      required: true,
    },

    userEmail: {
      type: String,
      default: "guest",
    },

    status: {
      type: String,
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
