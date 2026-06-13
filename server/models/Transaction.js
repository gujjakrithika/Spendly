const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  bucket: String,
  amount: Number,
  date: String,
});

module.exports = mongoose.model(
  "Transaction",
  transactionSchema
);