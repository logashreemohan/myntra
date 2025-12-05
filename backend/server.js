const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const userrouter = require("./routes/Userroutes");
const categoryrouter = require("./routes/Categoryroutes");
const productrouter = require("./routes/Productroutes");
const Bagroutes = require("./routes/Bagroutes");
const Wishlistroutes = require("./routes/Wishlistroutes");
const OrderRoutes = require("./routes/OrderRoutes");
const TransactionRoutes = require("./routes/TransactionRoutes");
const BrowsingHistoryRoutes = require("./routes/BrowsingHistoryRoutes");
// Add the new review routes
const ReviewRoutes = require("./routes/ReviewRoutes");
const cors = require('cors');
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors({
  origin: '*', 
  credentials: true, 
}));
app.get("/", (req, res) => {
  res.send("✅ Myntra backend in working");
});
app.use("/user", userrouter);
app.use("/category", categoryrouter);
app.use("/product", productrouter);
app.use("/bag", Bagroutes);
app.use("/wishlist", Wishlistroutes);
app.use("/order", OrderRoutes);
app.use("/transaction", TransactionRoutes);
app.use("/browsing-history", BrowsingHistoryRoutes);
// Register the new review routes
app.use("/review", ReviewRoutes);
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/myntra";
const PORT = process.env.PORT || 5000;

// Connect to MongoDB with error handling
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("Mongodb connected");
  })
  .catch((err) => {
    console.log("Failed to connect to MongoDB, running in mock mode:", err.message);
  });

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));