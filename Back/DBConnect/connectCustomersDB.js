const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

async function connectCustomersDB(){
  try {
    await mongoose.connect(process.env.CUSTOMERS_DB_URI);
    console.log("✅ Connected to Customers MongoDB");
  } catch (err) {
    console.error("Failed to connect to Customers DB:", err);
  }
};

module.exports = connectCustomersDB;
