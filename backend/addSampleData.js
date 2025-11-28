const axios = require('axios');

// Sample user ID (you can replace this with an actual user ID from your database)
const userId = "67364b7f8e9f1c0013a1b2c3"; // This is a sample ID, replace with actual user ID

// Sample product IDs from the product.json
const productIds = [
  "680b6d18b233cd8deb9da59b", // Casual White T-Shirt
  "680b6dcfb233cd8deb9da59c", // Denim Jacket
  "680b6debb233cd8deb9da59d", // Summer Dress
  "680b6dfdb233cd8deb9da59e"  // Classic Sneakers
];

// Function to add items to wishlist
async function addToWishlist() {
  try {
    console.log("Adding items to wishlist...");
    
    // Add Summer Dress and Denim Jacket to wishlist
    const wishlistItems = [
      {
        userId: userId,
        productId: productIds[2], // Summer Dress
        size: "M"
      },
      {
        userId: userId,
        productId: productIds[1], // Denim Jacket
        size: "L"
      }
    ];
    
    for (const item of wishlistItems) {
      const response = await axios.post('http://localhost:5000/wishlist', item);
      console.log(`Added ${item.productId} to wishlist:`, response.data);
    }
  } catch (error) {
    console.error("Error adding to wishlist:", error.message);
  }
}

// Function to add items to bag
async function addToBag() {
  try {
    console.log("Adding items to bag...");
    
    // Add Casual White T-Shirt and Classic Sneakers to bag
    const bagItems = [
      {
        userId: userId,
        productId: productIds[0], // Casual White T-Shirt
        size: "M",
        quantity: 2
      },
      {
        userId: userId,
        productId: productIds[3], // Classic Sneakers
        size: "UK8",
        quantity: 1
      }
    ];
    
    for (const item of bagItems) {
      const response = await axios.post('http://localhost:5000/bag', item);
      console.log(`Added ${item.productId} to bag:`, response.data);
    }
  } catch (error) {
    console.error("Error adding to bag:", error.message);
  }
}

// Run the functions
async function run() {
  await addToWishlist();
  await addToBag();
  console.log("Sample data added successfully!");
}

run();