const express = require("express");
const router = express.Router();
const Transaction = require("../models/transactions");

// ===== Page Routes =====

// Home route
router.get("/", (req, res) => {
  res.render("index", { title: "Home Page" });
});



// Rendered home page (alias)
router.get("/home", (req, res) => {
  res.render("index", { title: "Home Page" });
});

// === Dashboard Route (Logs transactions before rendering) ===
router.get("/dashboard", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    const transactionData = transactions.length > 0 ? transactions : null;

    // Log the transactions or null
    console.log("Fetched Transactions:", transactionData);

    res.render("dashboard", {
      title: "Dashboard Page",
      transactions: transactionData,
    });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).render("500", {
      title: "Server Error",
      message: "An error occurred while loading the dashboard.",
    });
  }
});

// === View single escrow transaction by query string ===
router.get("/escrow", async (req, res) => {
  try {
    const { transactionId } = req.query;

    if (!transactionId) {
      return res.status(400).send("Transaction ID is required");
    }

    const transaction = await Transaction.findOne({ transactionId });

    if (!transaction) {
      return res.status(404).render("transaction", {
        title: "Transaction Not Found",
        transaction: null,
        message: "No transaction found with this ID."
      });
    }

    // Render the transaction details page
    res.render("transactions", {
      title: "Escrow Transaction Details",
      transaction
    });
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).send("Server Error");
  }
});
// Get a transaction by ID (API endpoint)
router.get("/escrow/transaction/:transactionId", async (req, res) => {
  try {
    const { transactionId } = req.params;

    if (!transactionId) {
      return res.status(400).json({
        success: false,
        message: "Transaction ID is required"
      });
    }

    const transaction = await Transaction.findOne({ transactionId });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "No transaction found with this ID."
      });
    }

    // Return transaction as JSON
    res.status(200).json({
      success: true,
      transaction
    });
  } catch (error) {
    console.error("Error fetching transaction:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
});


// Dashboard page
router.get("/dashboard", (req, res) => {
  res.render("dashboard", { title: "Dashboard Page" });
});

// Escrow page
router.get("/escrow", (req, res) => {
  res.render("escrow", { title: "Escrow Page" });
});

// Create Transaction page
router.get("/create-transaction", (req, res) => {
  res.render("create-transaction", { title: "Create Transaction Page" });
});

module.exports = router;
