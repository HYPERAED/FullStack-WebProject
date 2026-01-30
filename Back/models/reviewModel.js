const mongoose = require("mongoose");
const reviewsConnection = require("../DBConnect/connectReviewsDB");

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  review: { type: String, required: true },
  rating: { type: Number, required: true },
  date: { type: String, required: true },
});

module.exports = reviewsConnection.model("Review", reviewSchema);
