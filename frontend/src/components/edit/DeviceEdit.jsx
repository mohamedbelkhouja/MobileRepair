import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DeviceEdit.css';
import { apiUrl } from '../../config/api';

const DeviceEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [device, setDevice] = useState({
    name: '',
    type: '',
    status: '',
    cost: '',
    under_warranty: false,
    description: '',
    client_id: '',
    drop_off_date: '',
    delivery_date: '',
    paye: false,
  });

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 🔹 Charger clients
  useEffect(() => {
    if (!token) return;
    const fetchClients = async () => {
      try {
        const res = await fetch(apiUrl('/api/clients'), {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Impossible de charger les clients');
        const data = await res.json();
        setClients(data);
      } catch (err) {
        setError('Impossible de charger les clients');
      }
    };
    fetchClients();
  }, [token]);

  // 🔹 Charger device
  useEffect(() => {
    if (!token) {
      alert("Vous devez être connecté.");
      navigate('/login');
      return;
    }

    const fetchDevice = async () => {
      try {
        const res = await fetch(apiUrl(`/api/devices/${id}`), {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Impossible de charger l’appareil');

        const data = await res.json();
        const d = data.device || data; // ← Adapter selon la structure API

        setDevice({
          name: d.name || '',
          type: d.type || '',
          status: d.status || '',
          cost: d.cost || '',
          under_warranty: Boolean(d.under_warranty),
          description: d.description || '',
          client_id: d.client_id || '',
          drop_off_date: d.drop_off_date ? d.drop_off_date.slice(0, 10) : '',
          delivery_date: d.delivery_date ? d.delivery_date.slice(0, 10) : '',
          paye: Boolean(d.paye),
        });
      } catch (err) {
        setError('Impossible de charger l’appareil');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDevice();
  }, [id, navigate, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDevice(prev => ({
      ...prev,
      [name]: name === 'under_warranty' || name === 'paye' ? Boolean(Number(value)) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch(apiUrl(`/api/devices/${id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(device),
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Erreur lors de la mise à jour');
      }
      setSuccess('Appareil mis à jour avec succès !');
      setTimeout(() => navigate(`/devices/${id}`), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="device-edit">
      <div className="device-edit-container">
        <h2>Modifier l'appareil</h2>
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}

        <form onSubmit={handleSubmit}>
          <label>
            Nom :
            <input type="text" name="name" value={device.name} onChange={handleChange} required />
          </label>

          <label>
            Type :
            <input type="text" name="type" value={device.type} onChange={handleChange} required />
          </label>

          <label>
            Status :
            <select name="status" value={device.status} onChange={handleChange}>
              <option value="">-- Choisir --</option>
              <option value="in_progress">En cours</option>
              <option value="fixable">Réparable</option>
              <option value="unfixable">Irréparable</option>
            </select>
          </label>

          <label>
            Sous garantie :
            <select name="under_warranty" value={device.under_warranty ? 1 : 0} onChange={handleChange}>
              <option value={1}>Oui</option>
              <option value={0}>Non</option>
            </select>
          </label>

          {!device.under_warranty && (
            <label>
              Coût :
              <input type="number" name="cost" value={device.cost} onChange={handleChange} min="0" step="0.01" />
            </label>
          )}

          <label>
            Description :
            <textarea name="description" value={device.description} onChange={handleChange} rows={4} />
          </label>

          <label>
            Client :
            <select name="client_id" value={device.client_id} onChange={handleChange}>
              <option value="">-- Choisir un client --</option>
              {clients.map(client => (
                <option key={client.id} value={client.id}>
                  {client.nom} {client.prenom}
                </option>
              ))}
            </select>
          </label>

          <label>
            Payé :
            <select name="paye" value={device.paye ? 1 : 0} onChange={handleChange}>
              <option value={1}>Oui</option>
              <option value={0}>Non</option>
            </select>
          </label>

          <label>
            Date dépôt :
            <input type="date" name="drop_off_date" value={device.drop_off_date} onChange={handleChange} />
          </label>

          <label>
            Date livraison :
            <input type="date" name="delivery_date" value={device.delivery_date} onChange={handleChange} />
          </label>

          <div className="form-buttons">
            <button type="submit" className="btn btn-primary">Enregistrer</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(`/devices/${id}`)}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeviceEdit;
