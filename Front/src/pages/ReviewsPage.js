import { useEffect, useState } from "react";
import Review from "../components/Review/Review";
import api from "../apis/ReviewAPI";
import "../styles/Reviewspage.css";

function Reviewspage() {
  
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    async function fetchReviews(){
      try {
        const res = await api.get("/"); // GET /reviews
        setReviews(res.data);
      } catch (err) {
        console.error("Failed to fetch reviews:", err);
      }
    };
    fetchReviews();
  }, []);

  return (
    <div className="reviews-container">
      <h2 className="reviews-title">Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p> No reviews yet...</p>
      ) : (
        <div className="reviews-list">
          {reviews.map((review) => (
            <Review key={review._id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Reviewspage;
