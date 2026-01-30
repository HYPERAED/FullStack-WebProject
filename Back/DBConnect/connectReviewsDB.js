// DBConnect/connectReviewsDB.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const reviewsConnection = mongoose.createConnection(process.env.REVIEWS_DB_URI);

reviewsConnection.on("connected", () => {
  console.log("✅ Connected to Reviews MongoDB");
});

reviewsConnection.on("error", (err) => {
  console.error("❌ Failed to connect to Reviews DB:", err);
});

module.exports = reviewsConnection; // export the connection object
