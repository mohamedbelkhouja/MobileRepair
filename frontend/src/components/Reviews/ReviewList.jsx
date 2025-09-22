import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ReviewList.css";

export default function ReviewList() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ message: "", rating: 1 });
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    fetchReviews();
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://127.0.0.1:8000/api/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCurrentUser(response.data);
    } catch (err) {
      console.error("Erreur utilisateur connecté", err);
    }
  };

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://127.0.0.1:8000/api/reviews", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReviews(response.data);
    } catch (err) {
      console.error("Erreur lors du chargement des avis", err);
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (review) => {
    setEditingId(review.id);
    setEditForm({ message: review.message, rating: review.rating });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({ message: "", rating: 1 });
  };

  const saveEdit = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://127.0.0.1:8000/api/reviews/${id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReviews((prev) =>
        prev.map((rev) => (rev.id === id ? { ...rev, ...editForm } : rev))
      );
      cancelEditing();
    } catch (err) {
      console.error("Erreur lors de la modification de l’avis", err);
    }
  };

  const deleteReview = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet avis ?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://127.0.0.1:8000/api/reviews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReviews((prev) => prev.filter((rev) => rev.id !== id));
    } catch (err) {
      console.error("Erreur lors de la suppression de l’avis", err);
    }
  };

  if (loading)
    return <p style={{ textAlign: "center" }}>Chargement des avis...</p>;

  return (
    <div className="review-page">
      <div className="review-list-container">
        <h2 style={{ textAlign: "center" }}>Avis des utilisateurs</h2>
        {reviews.length === 0 ? (
          <p>Aucun avis pour l’instant.</p>
        ) : (
          <ul>
            {reviews.map((review) => {
              const canEditOrDelete =
                currentUser &&
                (currentUser.role === "admin" ||
                  Number(currentUser.id) === Number(review.user_id) ||
                  Number(currentUser.id) === Number(review.user?.id));

              return (
                <li key={review.id} className="review-item">
                  <div className="review-header">
                    <img
                      src={
                        review.user?.profile_picture
                          ? `http://127.0.0.1:8000/storage/${review.user.profile_picture}`
                          : "/profile.jfif" // <-- image par défaut
                      }
                      alt="Profile"
                      className="profile-img"
                    />
                    <p className="review-user">
                      {review.user?.nom} {review.user?.prenom} ⭐ {review.rating}/5
                    </p>
                  </div>

                  {editingId === review.id ? (
                    <div className="edit-form">
                      <textarea
                        value={editForm.message}
                        onChange={(e) =>
                          setEditForm({ ...editForm, message: e.target.value })
                        }
                      />
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={editForm.rating}
                        onChange={(e) =>
                          setEditForm({ ...editForm, rating: e.target.value })
                        }
                      />
                      <div className="actions">
                        <button
                          className="btn save"
                          onClick={() => saveEdit(review.id)}
                        >
                          💾 Enregistrer
                        </button>
                        <button className="btn cancel" onClick={cancelEditing}>
                          ❌ Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="review-message">{review.message}</p>
                      <span className="review-date">
                        {new Date(review.created_at).toLocaleString()}
                      </span>

                      {canEditOrDelete && (
                        <div className="actions">
                          <button
                            className="btn edit"
                            onClick={() => startEditing(review)}
                          >
                            Modifier
                          </button>
                          <button
                            className="btn delete"
                            onClick={() => deleteReview(review.id)}
                          >
                            Supprimer
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
