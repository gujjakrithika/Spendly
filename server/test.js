require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

async function test() {
  try {
    await client.connect();
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.log(err);
  }
}

test();