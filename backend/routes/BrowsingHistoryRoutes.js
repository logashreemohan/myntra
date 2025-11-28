const express = require("express");
const BrowsingHistory = require("../models/BrowsingHistory");
const router = express.Router();

// Add item to browsing history
router.post("/", async (req, res) => {
  try {
    const { userId, productId, category } = req.body;
    
    // Check if the item already exists in browsing history
    const existingItem = await BrowsingHistory.findOne({ userId, productId });
    
    if (existingItem) {
      // Update the viewedAt timestamp
      existingItem.viewedAt = new Date();
      await existingItem.save();
      res.status(200).json(existingItem);
    } else {
      // Create new browsing history item
      const browsingHistoryItem = new BrowsingHistory({
        userId,
        productId,
        category
      });
      const savedItem = await browsingHistoryItem.save();
      res.status(201).json(savedItem);
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Get user's browsing history
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const browsingHistory = await BrowsingHistory.find({ userId })
      .sort({ viewedAt: -1 })
      .limit(20)
      .populate("productId");
    
    res.status(200).json(browsingHistory);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Delete item from browsing history
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await BrowsingHistory.findByIdAndDelete(id);
    res.status(200).json({ message: "Item removed from browsing history" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error removing item from browsing history" });
  }
});

module.exports = router;