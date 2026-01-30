const reviewService = require("../services/reviewServices");
const Review = require("../models/reviewModel");

async function getAllReviews(req, res) {
  try {
    const reviews = await reviewService.getAllReviews();
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
}

async function createReview(req, res) {
  try {
    const { name, email, review, rating, date } = req.body;

    const existing = await Review.findOne({ email });  
    if (existing) {
      return res.status(409).json({ error: "duplicate email" });
    }

    const newReview = await reviewService.createReview({
      name,
      email,
      review,
      rating,
      date,
    });

    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = {
  getAllReviews,
  createReview,
};
