const mongoose = require("mongoose");

const BrowsingHistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    viewedAt: { type: Date, default: Date.now },
    category: String,
  },
  { timestamps: true }
);

// Index for efficient querying
BrowsingHistorySchema.index({ userId: 1, viewedAt: -1 });
BrowsingHistorySchema.index({ userId: 1, category: 1 });

module.exports = mongoose.model("BrowsingHistory", BrowsingHistorySchema);