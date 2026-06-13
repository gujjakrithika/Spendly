const mongoose = require("mongoose");

const bucketSchema = new mongoose.Schema({
  name: String,
  budget: Number,
  spent: Number,
});

module.exports = mongoose.model("Bucket", bucketSchema);