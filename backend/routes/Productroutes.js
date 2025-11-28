const express = require("express");
const Product = require("../models/Product");
const Category = require("../models/Category");
const Wishlist = require("../models/Wishlist");
const BrowsingHistory = require("../models/BrowsingHistory");
const router = express.Router();

// Mock product data for when MongoDB is not available
const mockProducts = [
  {
    _id: "680b6d18b233cd8deb9da59b",
    name: "Casual White T-Shirt",
    brand: "Roadster",
    price: 499,
    discount: "60% OFF",
    description: "Classic white t-shirt made from premium cotton. Perfect for everyday wear with a comfortable regular fit.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&auto=format&fit=crop"
    ]
  },
  {
    _id: "680b6dcfb233cd8deb9da59c",
    name: "Denim Jacket",
    brand: "Levis",
    price: 2499,
    discount: "40% OFF",
    description: "Classic denim jacket with a modern twist. Features premium quality denim and comfortable fit.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601933973783-43cf8a7d4c5f?w=500&auto=format&fit=crop"
    ]
  },
  {
    _id: "680b6debb233cd8deb9da59d",
    name: "Summer Dress",
    brand: "ONLY",
    price: 1299,
    discount: "50% OFF",
    description: "Flowy summer dress perfect for warm weather. Made from lightweight fabric with a flattering cut.",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623609163859-ca93c959b98a?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop"
    ]
  },
  {
    _id: "680b6dfdb233cd8deb9da59e",
    name: "Classic Sneakers",
    brand: "Nike",
    price: 3499,
    discount: "30% OFF",
    description: "Versatile sneakers that combine style and comfort. Perfect for both casual wear and light exercise.",
    sizes: ["UK6", "UK7", "UK8", "UK9", "UK10"],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop"
    ]
  }
];

router.get("/", async (req, res) => {
  try {
    // Try to fetch from database first
    const products = await Product.find().catch(err => {
      console.log("Using mock data for products");
      return mockProducts;
    });
    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/:id", async (req, res) => {
  const productid = req.params.id;
  try {
    // Try to fetch from database first
    const product = await Product.findById(productid).catch(err => {
      console.log("Using mock data for product");
      return mockProducts.find(p => p._id === productid);
    });
    
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json(product);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// New endpoint for product recommendations
router.get("/:id/recommendations", async (req, res) => {
  const productId = req.params.id;
  const userId = req.query.userId; // Optional userId for personalized recommendations
  
  try {
    // Get the current product
    const currentProduct = await Product.findById(productId).catch(err => {
      console.log("Using mock data for current product");
      return mockProducts.find(p => p._id === productId);
    });
    
    if (!currentProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    let recommendations = [];
    
    // If userId is provided, get personalized recommendations
    if (userId) {
      recommendations = await getPersonalizedRecommendations(userId, currentProduct, productId);
    } else {
      // Get general recommendations based on category and similarity
      recommendations = await getGeneralRecommendations(currentProduct, productId);
    }
    
    res.status(200).json(recommendations);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Helper function for personalized recommendations
async function getPersonalizedRecommendations(userId, currentProduct, productId) {
  try {
    // Get user's wishlist items
    const wishlistItems = await Wishlist.find({ userId }).populate("productId").catch(err => {
      console.log("Using mock data for wishlist");
      return []; // Return empty array if database is not available
    });
    
    // Get user's browsing history (last 20 items)
    const browsingHistory = await BrowsingHistory.find({ userId })
      .sort({ viewedAt: -1 })
      .limit(20)
      .populate("productId")
      .catch(err => {
        console.log("Using mock data for browsing history");
        return []; // Return empty array if database is not available
      });
    
    // Get products from the same category as the current product
    const categoryProducts = await Product.find({
      _id: { $ne: productId },
      brand: currentProduct.brand
    }).limit(10).catch(err => {
      console.log("Using mock data for category products");
      return mockProducts.filter(p => p._id !== productId && p.brand === currentProduct.brand);
    });
    
    // Combine all recommendations and remove duplicates
    const allRecommendations = [
      ...wishlistItems.map(item => item.productId),
      ...browsingHistory.map(item => item.productId),
      ...categoryProducts
    ];
    
    // Remove duplicates and the current product
    const uniqueRecommendations = allRecommendations
      .filter((product, index, self) => 
        product && 
        product._id.toString() !== productId &&
        index === self.findIndex(p => p && p._id.toString() === product._id.toString())
      )
      .slice(0, 10); // Limit to 10 recommendations
    
    return uniqueRecommendations;
  } catch (error) {
    console.log("Error in getPersonalizedRecommendations:", error);
    // Fallback to general recommendations
    return await getGeneralRecommendations(currentProduct, productId);
  }
}

// Helper function for general recommendations
async function getGeneralRecommendations(currentProduct, productId) {
  try {
    // Get products from the same category/brand
    const similarProducts = await Product.find({
      _id: { $ne: productId },
      $or: [
        { brand: currentProduct.brand },
        { name: { $regex: currentProduct.name.split(' ')[0], $options: 'i' } }
      ]
    }).limit(10).catch(err => {
      console.log("Using mock data for similar products");
      return mockProducts.filter(p => 
        p._id !== productId && 
        (p.brand === currentProduct.brand || 
         p.name.toLowerCase().includes(currentProduct.name.split(' ')[0].toLowerCase()))
      );
    });
    
    return similarProducts;
  } catch (error) {
    console.log("Error in getGeneralRecommendations:", error);
    // Return some mock recommendations as a last resort
    return mockProducts.filter(p => p._id !== productId).slice(0, 5);
  }
}

module.exports = router;