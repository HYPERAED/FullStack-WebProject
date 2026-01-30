import { Star, User } from "lucide-react";
import "./Review.css"

function Review({review }) {
  return (
    <div className="review-card">
      <h3><User size={28} /> {review.name}</h3>
      <p>{review.review}</p>

      <div className="review-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={18}
            color={star <= review.rating ? "#FFD700" : "#ccc"}
            fill={star <= review.rating ? "#FFD700" : "none"}
          />
        ))}
      </div>

      <small>{review.date}</small>
    </div>
  );
}

export default Review;
