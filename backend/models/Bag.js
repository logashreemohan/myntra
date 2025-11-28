const mongoose = require("mongoose");

const BagItemSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    size: String,
    quantity: Number,
    savedForLater: { type: Boolean, default: false } // Add this field for Save for Later feature
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bag", BagItemSchema);