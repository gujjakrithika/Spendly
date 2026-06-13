//require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const Bucket = require("./models/Bucket");
const Transaction = require("./models/Transaction");
const User = require("./models/User");

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/spendly")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log(err));


//mongoose.connect(process.env.MONGO_URI)
  //.then(() => console.log("MongoDB Connected ✅"))
  //.catch((err) => {
  //console.log("ERROR NAME:", err.name);
  //console.log("ERROR MESSAGE:", err.message);
//});
app.get("/", (req, res) => {
  res.send("Spendly Backend Running 🚀");
});
app.get("/buckets", async (req, res) => {
  const buckets = await Bucket.find();
  res.json(buckets);
});
app.post("/buckets", async (req, res) => {
  const bucket = new Bucket(req.body);

  await bucket.save();

  res.json({
    message: "Bucket added successfully",
  });
});
app.put("/buckets/:id", async (req, res) => {
  const updatedBucket = await Bucket.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedBucket);
});
app.delete("/buckets/:id", async (req, res) => {
  await Bucket.findByIdAndDelete(req.params.id);

  res.json({
    message: "Bucket deleted successfully",
  });
});
app.get("/transactions", async (req, res) => {
  const transactions = await Transaction.find();

  res.json(transactions);
});

app.post("/transactions", async (req, res) => {
  const transaction = new Transaction(req.body);

  await transaction.save();

  res.json({
    message: "Transaction added",
  });
});
app.delete("/transactions/:id", async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);

  res.json({
    message: "Transaction deleted",
  });
});app.post("/signup", async (req, res) => {
  const user = new User(req.body);

  await user.save();

  res.json({
    message: "User created successfully",
  });
});
app.post("/login", async (req, res) => {
  console.log(req.body);
  const { email, password } = req.body;

  const user = await User.findOne({
    email,
    password,
  });
  console.log(user);

  if (user) {
    res.json({
      success: true,
      message: "Login successful",
      name: user.name,
    });
  } else {
    res.json({
      success: false,
      message: "Invalid credentials",
    });
  }
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});