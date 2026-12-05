import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';
import { apiUrl } from '../../config/api';

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    adresse: '',
    description: '',
    role: '',
  });

  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(''); // Reset des erreurs

    try {
      const response = await fetch(apiUrl('/api/register'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        // Récupérer les erreurs de validation ou message serveur
        const errorData = await response.json();
        setErrorMessage(errorData.message || 'Une erreur est survenue lors de l’inscription.');
        return;
      }

      const data = await response.json();

      // Redirection après succès
      navigate('/');

    } catch (error) {
      console.error('Erreur réseau :', error);
      setErrorMessage('Erreur réseau : impossible de contacter le serveur.');
    }
  };

  return (
    <div className="signup">
    <div className="signup-col" id="Signup">
      <h1>Créer un compte</h1>

      {errorMessage && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="nom">Nom</label>
        <input type="text" name="nom" value={formData.nom} onChange={handleChange} required />

        <label htmlFor="prenom">Prénom</label>
        <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="telephone">Téléphone</label>
        <input type="text" name="telephone" value={formData.telephone} onChange={handleChange} required />

        <label htmlFor="adresse">Adresse</label>
        <input type="text" name="adresse" value={formData.adresse} onChange={handleChange} />

        <label htmlFor="description">Description de la panne</label>
        <textarea name="description" rows="3" value={formData.description} onChange={handleChange}></textarea>

        <label htmlFor="role">Type d'utilisateur</label>
        <select name="role" value={formData.role} onChange={handleChange} required>
          <option value="">-- Sélectionnez un rôle --</option>
          <option value="client">Client</option>
          <option value="employe">Employé</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" className="btn dark-btn">S'inscrire</button>
      </form>
    </div>
    </div>
  );
};

export default Signup;
