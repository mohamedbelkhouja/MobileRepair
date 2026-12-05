import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import { apiUrl } from '../../config/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post(apiUrl('/api/login'), { email, password });

      console.log('Réponse API brute :', response);
      console.log('response.data :', response.data);

      const data = response.data;

      // 🔹 Vérifier si la réponse contient user, id ou token
      const token = data.token || data.access_token || '';
      const role = data.role || (data.user && data.user.role) || 'client';
      const id = data.id || (data.user && data.user.id) || 0;

      if (!token) {
        throw new Error('Réponse API invalide : pas de token');
      }

      // 🔹 Stockage
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('user_id', id);

      navigate('/'); // redirection
    } catch (err) {
      console.error('Erreur de connexion:', err);
      if (err.response && err.response.status === 401) {
        setError("Email ou mot de passe incorrect");
      } else {
        setError(err.message || "Erreur serveur ou réseau");
      }
    }
  };

  return (
    <div className="login">
      <div className="login-col">
        <h1>Connexion</h1>
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Entrez votre email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="Entrez votre mot de passe"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn dark-btn">Se connecter</button>
          {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;
