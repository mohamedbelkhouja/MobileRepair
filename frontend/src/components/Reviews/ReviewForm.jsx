import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ReviewForm.css";
import { apiUrl } from "../../config/api";

export default function ReviewForm({ onReviewAdded = () => {} }) {
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        apiUrl("/api/reviews"),
        { message, rating },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onReviewAdded(response.data.review); // Ajoute avis si besoin
      setMessage("");
      setRating(5);
      setHoverRating(0);
      setError(null);
      setSuccess("Votre avis a été envoyé avec succès !");

      // REDIRECTION VERS /reviews
      navigate("/reviews");
    } catch (err) {
      setError("Impossible d'envoyer l'avis 😢");
      setSuccess(null);
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="add-device-page">
      <div className="add-device-container">
        <h2>Laisser un avis</h2>
        <form onSubmit={handleSubmit} className="add-device-form">
          {error && <p className="error-msg">{error}</p>}
          {success && <p className="success-msg">{success}</p>}

          <div className="form-group">
            <textarea
              placeholder="Votre avis..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div className="form-group star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`star ${star <= (hoverRating || rating) ? "filled" : ""}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                ★
              </span>
            ))}
          </div>

          <button type="submit">Envoyer</button>
        </form>
      </div>
    </div>
  );
}
