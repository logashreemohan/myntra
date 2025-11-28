const express = require("express");
const Bag = require("../models/Bag");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const Bags = new Bag(req.body);
    const saveitem = await Bags.save();
    res.status(200).json(saveitem);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/:userid", async (req, res) => {
  try {
    const bag = await Bag.find({ userId: req.params.userid }).populate(
      "productId"
    );
    res.status(200).json(bag);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Add PUT route for updating item quantity
router.put("/:itemid", async (req, res) => {
  try {
    const { quantity } = req.body;
    const updatedItem = await Bag.findByIdAndUpdate(
      req.params.itemid,
      { quantity },
      { new: true }
    ).populate("productId");
    
    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }
    
    res.status(200).json(updatedItem);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error updating item" });
  }
});

router.delete("/:itemid", async (req, res) => {
  try {
    await Bag.findByIdAndDelete(req.params.itemid);
    res.status(200).json({ message: "Item removed from bag" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error removing item from bag" });
  }
});

// New route to update item's savedForLater status
router.put("/:itemid/saved-for-later", async (req, res) => {
  try {
    const { savedForLater } = req.body;
    const updatedItem = await Bag.findByIdAndUpdate(
      req.params.itemid,
      { savedForLater },
      { new: true }
    ).populate("productId");
    
    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }
    
    res.status(200).json(updatedItem);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error updating item" });
  }
});

// New route to get only saved for later items
router.get("/:userid/saved-for-later", async (req, res) => {
  try {
    const savedItems = await Bag.find({ 
      userId: req.params.userid, 
      savedForLater: true 
    }).populate("productId");
    res.status(200).json(savedItems);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// New route to get only active cart items (not saved for later)
router.get("/:userid/active", async (req, res) => {
  try {
    const activeItems = await Bag.find({ 
      userId: req.params.userid, 
      savedForLater: false 
    }).populate("productId");
    res.status(200).json(activeItems);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;