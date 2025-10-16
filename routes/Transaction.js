const express = require("express");
const router = express.Router();
const Transaction = require("../models/transactions");

// === Get all transactions (optional route if needed elsewhere) ===
router.get("/", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });
    res.render("dashboard", { title: "Dashboard Page", transactions });
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).send("Server Error");
  }
});
router.get("/create-transaction", (req, res) => {
  res.render("create-transaction", { title: "Create Transaction Page" });
});


// === Create a new transaction ===
router.post("/", async (req, res) => {
  try {
    const {
      transactionId,
      sellerAddress,
      tokenContract,
      purchasePrice,
      tokenAmount,
      createdAt,
      expiresAt,
      status,
    } = req.body;

    // Create a new transaction document
    await Transaction.create({
      transactionId,
      sellerAddress,
      tokenContract,
      purchasePrice,
      tokenAmount,
      createdAt,
      expiresAt,
      status,
    });

    // Redirect to dashboard after saving
    res.redirect("/dashboard");
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).send("Server Error");
  }
});
// Generate Link page
// === Generate Link Route (Fetch Transactions or Redirect) ===
router.get("/generate-link", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });

    if (!transactions || transactions.length === 0) {
      console.log("No transactions found. Redirecting to /transactions...");
      return res.redirect("/transactions");
    }

    res.render("generate-link", {
      title: "Generate Link Page",
      transactions,
    });
  } catch (error) {
    console.error("Error fetching transactions for generate-link:", error);
    res.status(500).render("500", {
      title: "Server Error",
      message: "An error occurred while fetching transactions.",
    });
  }
});
router.get("/php-link", async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ createdAt: -1 });

    if (!transactions || transactions.length === 0) {
      console.log("No transactions found. Redirecting to /transactions...");
      return res.redirect("/transactions");
    }

    res.render("php-link", {
      title: "Generate Link Page",
      transactions,
    });
  } catch (error) {
    console.error("Error fetching transactions for generate-link:", error);
    res.status(500).render("500", {
      title: "Server Error",
      message: "An error occurred while fetching transactions.",
    });
  }
});

// === POST /generate-link ===
router.post("/generate-link", async (req, res) => {
  try {
    const { transaction } = req.body; // form field name="transaction"
    if (!transaction) {
      console.log("Transaction ID missing in request body");
      return res.status(400).send("Transaction ID is required");
    }

    // Generate secure transaction access link
    const url = `${req.protocol}://${req.get("host")}/escrow?transactionId=${transaction}`;
    console.log("Generated Access Link:", url);
    // Update the transaction record
    const updatedTransaction = await Transaction.findOneAndUpdate(
      { transactionId: transaction },
      { url }, // add or update this field dynamically
      { new: true }
    );

    if (!updatedTransaction) {
      console.log(`No transaction found for ID: ${transaction}`);
      return res.status(404).send("Transaction not found");
    }

    console.log("Updated Transaction:", updatedTransaction);

    // Render single-transaction.ejs with updated details
    res.render("single-transaction", {
      title: "Transaction Details",
      transaction: updatedTransaction,
    });
  } catch (error) {
    console.error("Error generating transaction link:", error);
    res.status(500).render("500", {
      title: "Server Error",
      message: "An error occurred while generating the transaction link.",
    });
  }
});
// === POST /generate-link ===
router.post("/php-link", async (req, res) => {
  try {
    const { transaction } = req.body; // form field name="transaction"

    if (!transaction) {
      console.log("Transaction ID missing in request body");
      return res.status(400).send("Transaction ID is required");
    }

    // ✅ Use your PHP page URL instead of Node route
    const url = `https://93.127.160.46:8080/escrow2/transaction.php?transactionId=${transaction}`;
    console.log("Generated Access Link:", url);

    // ✅ Update the transaction document with the PHP page URL
    const updatedTransaction = await Transaction.findOneAndUpdate(
      { transactionId: transaction },
      { url }, // add or update this field dynamically
      { new: true }
    );

    if (!updatedTransaction) {
      console.log(`No transaction found for ID: ${transaction}`);
      return res.status(404).send("Transaction not found");
    }

    console.log("Updated Transaction:", updatedTransaction);

    // ✅ Render your confirmation page (EJS)
    res.render("single-transaction", {
      title: "Transaction Link Generated",
      transaction: updatedTransaction,
      phpLink: url, // pass it to the view if you want to display the link
    });
  } catch (error) {
    console.error("Error generating transaction link:", error);
    res.status(500).render("500", {
      title: "Server Error",
      message: "An error occurred while generating the transaction link.",
    });
  }
});


module.exports = router;
