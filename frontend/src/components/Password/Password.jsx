import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Password.css';
import { apiUrl } from '../../config/api';

export default function Password() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Utilisateur non connecté');

      const response = await axios.get(apiUrl('/api/me'), {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log('✅ Utilisateur connecté :', response.data);
      setCurrentUser(response.data);
    } catch (err) {
      console.error('❌ Erreur utilisateur connecté', err);
      setError('Impossible de récupérer l’utilisateur connecté.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (newPassword !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Utilisateur non connecté');

      const response = await axios.post(
        apiUrl('/api/change-password'),
        {
          current_password: currentPassword,
          new_password: newPassword,
          new_password_confirmation: confirmPassword,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage(response.data.message || 'Mot de passe changé avec succès.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      if (err.response?.data?.errors) {
        setError(Object.values(err.response.data.errors).flat().join(' '));
      } else {
        setError(err.response?.data?.message || 'Erreur lors du changement de mot de passe.');
      }
      console.error('Erreur change-password:', err);
    }
  };

  if (loading) return <p>Chargement de l’utilisateur…</p>;
  if (!currentUser) return <p>Vous devez être connecté pour changer le mot de passe.</p>;

  return (
    <div className="password">
      <div className="password-container">
        <h2>Changer le mot de passe de {currentUser.nom}</h2>
        <form onSubmit={handleChangePassword} className="password-form">
          <div className="form-group">
            <label>Mot de passe actuel</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Nouveau mot de passe</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn dark-btn">
            Changer le mot de passe
          </button>

          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}
        </form>
      </div>
    </div>
  );
}
