import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import './Avis.css';
import { apiUrl, storageUrl } from '../../config/api';

const Avis = () => {
  const slider = useRef();
  const [reviews, setReviews] = useState([]);
  const [tx, setTx] = useState(0);
  const visibleSlides = 2; // toujours 2 avis visibles

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(apiUrl("/api/reviews"), {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReviews(response.data);
      } catch (err) {
        console.error("Erreur lors du chargement des avis", err);
      }
    };
    fetchReviews();
  }, []);

  const slideForward = () => {
    if (reviews.length <= visibleSlides) return;

    const maxTranslate = -(reviews.length - visibleSlides) * (100 / visibleSlides);
    setTx(prev => {
      const newTx = Math.max(prev - (100 / visibleSlides), maxTranslate);
      slider.current.style.transform = `translateX(${newTx}%)`;
      return newTx;
    });
  };

  const slideBackward = () => {
    if (reviews.length <= visibleSlides) return;

    setTx(prev => {
      const newTx = Math.min(prev + (100 / visibleSlides), 0);
      slider.current.style.transform = `translateX(${newTx}%)`;
      return newTx;
    });
  };

  return (
    <div className="avis" id="avis">
      <i className="bx bx-chevron-left back-btn" onClick={slideBackward}></i>
      <i className="bx bx-chevron-right next-btn" onClick={slideForward}></i>

      <div className="slider-wrapper" style={{ overflow: 'hidden' }}>
        <ul
          ref={slider}
          style={{
            display: 'flex',
            transition: 'transform 0.3s ease',
            padding: 0,
            margin: 0,
          }}
        >
          {reviews.length === 0 ? (
            <li style={{ flex: `0 0 100%` }}>Aucun avis pour l’instant.</li>
          ) : (
            reviews.map((review) => (
              <li
                key={review.id}
                style={{ flex: `0 0 ${100 / visibleSlides}%`, listStyle: 'none', padding: '0 10px' }}
              >
                <div className="slide" style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
                  <div className="user-info">
                    <img
                      src={
                        review.user?.profile_picture
                          ? storageUrl(review.user.profile_picture)
                          : "/profile.jfif" // image par défaut depuis public/
                      }
                      alt="Profile"
                      className="profile-img"
                    />
                    <div>
                      <h3>
                        {review.user ? `${review.user.nom} ${review.user.prenom}` : "Utilisateur supprimé"}
                      </h3>
                      <span>{new Date(review.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <p>{review.message}</p>
                  <p>⭐ {review.rating}/5</p>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Avis;
