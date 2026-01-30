const Review = require("../models/reviewModel");

async function getAllReviews() {
  return await Review.find().sort({ _id: -1 });
};

async function createReview(reviewData){
  return await Review.create(reviewData);
};

module.exports = {
  getAllReviews,
  createReview,
};

