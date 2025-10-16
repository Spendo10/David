// models/Transaction.js
const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    sellerAddress: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: false,
      trim: true,
    },
    tokenContract: {
      type: String,
      required: true,
      trim: true,
    },
    purchasePrice: {
      type: Number,
      required: true,
    },
    tokenAmount: {
      type: Number,
      required: true,
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "expired", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);


module.exports = mongoose.model("Transaction", transactionSchema);
