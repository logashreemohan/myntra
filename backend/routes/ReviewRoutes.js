const express = require("express");
const Product = require("../models/Product");
const User = require("../models/User");
const router = express.Router();

// Add a review to a product
router.post("/:productId/reviews", async (req, res) => {
  try {
    const { productId } = req.params;
    const { userId, rating, comment } = req.body;

    // Validate input
    if (!userId || !rating || !comment) {
      return res.status(400).json({ message: "User ID, rating, and comment are required" });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Find the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Find the product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Create the review
    const review = {
      userId,
      rating,
      comment,
      userName: user.name || "Anonymous",
      userAvatar: user.avatar || ""
    };

    // Add review to product
    product.reviews.push(review);
    
    // Update average rating and total reviews
    const totalReviews = product.reviews.length;
    const sumRatings = product.reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalReviews > 0 ? (sumRatings / totalReviews) : 0;
    
    product.averageRating = parseFloat(averageRating.toFixed(1));
    product.totalReviews = totalReviews;

    // Save the product
    await product.save();

    res.status(201).json({ 
      message: "Review added successfully",
      product: {
        averageRating: product.averageRating,
        totalReviews: product.totalReviews
      }
    });
  } catch (error) {
    console.error("Error adding review:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Get all reviews for a product
router.get("/:productId/reviews", async (req, res) => {
  try {
    const { productId } = req.params;

    // Find the product and populate reviews
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      reviews: product.reviews,
      averageRating: product.averageRating,
      totalReviews: product.totalReviews
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// Delete a review
router.delete("/:productId/reviews/:reviewId", async (req, res) => {
  try {
    const { productId, reviewId } = req.params;

    // Find the product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Find the review index
    const reviewIndex = product.reviews.findIndex(review => review._id.toString() === reviewId);
    if (reviewIndex === -1) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Remove the review
    product.reviews.splice(reviewIndex, 1);

    // Update average rating and total reviews
    const totalReviews = product.reviews.length;
    const sumRatings = totalReviews > 0 ? product.reviews.reduce((sum, review) => sum + review.rating, 0) : 0;
    const averageRating = totalReviews > 0 ? (sumRatings / totalReviews) : 0;
    
    product.averageRating = parseFloat(averageRating.toFixed(1));
    product.totalReviews = totalReviews;

    // Save the product
    await product.save();

    res.status(200).json({ 
      message: "Review deleted successfully",
      product: {
        averageRating: product.averageRating,
        totalReviews: product.totalReviews
      }
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;