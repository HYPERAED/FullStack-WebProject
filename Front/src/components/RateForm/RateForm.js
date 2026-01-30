import { useState, useEffect, useContext } from "react";
import { Star } from "lucide-react";
import { UserContext } from "../../UserContext";
import api from "../../apis/ReviewAPI";
import "./RateForm.css";

function RateForm() {
  
  const { user } = useContext(UserContext);
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.email) {
      setName(user.name);
      setEmail(user.email);
    } else {
      setName("");
      setEmail("");
    }
  }, [user.email, user.name]); // Update when user changes




  async function handleSubmit(e) {
    e.preventDefault();

    if (rating === 0) {
      setMessage("Please select a rating before submitting");
      return;
    }

    const newReview = {
      name,
      email,
      review,
      rating,
      date: new Date().toLocaleDateString(),
    };

    try {
      await api.post("/", newReview);
      setReview("");
      setRating(0);
      if (!user?.email) {
        setName("");
        setEmail("");
      }
      setMessage("Thank you! Your review has been submitted");
    } catch (err) {
      console.error("Failed to submit review:", err);
      if (err.response?.status === 409) {
        setMessage("You have already submitted a review");
      } else {
        setMessage("Failed to submit review. Please try again.");
      }
    }
  }

  return (
    <div className="contact-form-section">
      <h2 className="section-title">Leave a Review</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name :</label>
          <input
            type="text"
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            readOnly={!!user?.email}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email :</label>
          <input
            type="email"
            id="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            readOnly={!!user?.email}
          />
        </div>

        <div className="form-group">
          <label htmlFor="review">Review :</label>
          <textarea
            id="review"
            rows="4"
            required
            value={review}
            onChange={(e) => setReview(e.target.value)}
          ></textarea>
        </div>

        <div className="form-group">
          <label>Rate the site :</label>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                color={star <= rating ? "#FFD700" : "#ccc"}
                fill={star <= rating ? "#FFD700" : "none"}
                onClick={() => {
                  setRating(star);
                  setMessage("");
                }}
              />
            ))}
          </div>
          {message && (
            <p
              className={
                message.includes("Thank") ? "message-success" : "message-error"
              }
            >
              {message}
            </p>
          )}
        </div>

        <button type="submit" className="submit-btn">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default RateForm;
