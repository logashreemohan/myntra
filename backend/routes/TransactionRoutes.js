const express = require("express");
const Order = require("../models/Order");
const PDFDocument = require("pdfkit");
const router = express.Router();

// Get user transactions
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;
    
    // Build query
    let query = { userId };
    
    // Add date filter if provided
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const orders = await Order.find(query).sort({ createdAt: -1 });
    
    // Transform orders into transaction format
    const transactions = orders.map(order => ({
      id: order._id,
      date: order.date,
      amount: order.total,
      status: order.status,
      paymentMode: order.paymentMethod,
      items: order.items.length,
    }));
    
    res.status(200).json(transactions);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Export transactions as CSV
router.get("/export/csv/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;
    
    // Build query
    let query = { userId };
    
    // Add date filter if provided
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const orders = await Order.find(query).sort({ createdAt: -1 });
    
    // Create CSV content
    let csvContent = "ID,Date,Amount,Status,Payment Mode,Items Count\n";
    
    orders.forEach(order => {
      csvContent += `"${order._id}","${order.date}","${order.total}","${order.status}","${order.paymentMethod}","${order.items.length}"\n`;
    });
    
    res.header("Content-Type", "text/csv");
    res.attachment("transactions.csv");
    return res.send(csvContent);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

// Export transactions as PDF
router.get("/export/pdf/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;
    
    // Build query
    let query = { userId };
    
    // Add date filter if provided
    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const orders = await Order.find(query).sort({ createdAt: -1 });
    
    // Create a document
    const doc = new PDFDocument();
    
    // Set response headers
    res.header("Content-Type", "application/pdf");
    res.attachment("transactions.pdf");
    
    // Pipe the PDF to the response
    doc.pipe(res);
    
    // Add title
    doc.fontSize(20).text("Transaction History Report", { align: "center" });
    doc.moveDown();
    
    // Add user info
    doc.fontSize(12).text(`Generated on: ${new Date().toLocaleDateString()}`);
    doc.text(`User ID: ${userId}`);
    
    // Add date filter info if applied
    if (startDate && endDate) {
      doc.text(`Period: ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}`);
    }
    
    doc.moveDown();
    
    // Add table header
    doc.fontSize(12).text("ID", 50, 150)
       .text("Date", 150, 150)
       .text("Amount", 250, 150)
       .text("Status", 350, 150)
       .text("Payment Mode", 450, 150);
    
    // Draw line under header
    doc.moveTo(50, 170).lineTo(550, 170).stroke();
    
    // Add transactions
    let y = 190;
    orders.forEach((order, index) => {
      if (y > 700) { // Create new page if needed
        doc.addPage();
        y = 50;
      }
      
      doc.fontSize(10)
         .text(order._id.toString().substring(0, 8), 50, y)
         .text(new Date(order.date).toLocaleDateString(), 150, y)
         .text(`₹${order.total}`, 250, y)
         .text(order.status, 350, y)
         .text(order.paymentMethod, 450, y);
      
      y += 30;
    });
    
    // Finalize the PDF
    doc.end();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;