import React, { useState, useEffect } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import axios from "axios";
import { apiUrl } from "../../config/api";

export default function ReviewPage() {
  const [reviews, setReviews] = useState([]);

  // Charger les avis existants
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const token = localStorage.getItem("token"); // si API protégée
        const response = await axios.get(apiUrl("/api/reviews"), {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReviews(response.data); // Assurez-vous que response.data contient les users
      } catch (err) {
        console.error("Impossible de charger les avis", err);
      }
    };
    fetchReviews();
  }, []);

  // Ajouter un nouvel avis
  const handleReviewAdded = (newReview) => {
    setReviews([newReview, ...reviews]);
  };

  return (
    <div className="add-device-page">
      <h2 style={{ textAlign: "center", color: "#212ea0", marginTop: "20px" }}>
        Avis des clients
      </h2>

      <div className="add-device-container">
        <ReviewForm onReviewAdded={handleReviewAdded} />
      </div>

      <ReviewList reviews={reviews} />
    </div>
  );
}
