import React, { useState, useEffect } from 'react';
import './Device.css';
import Footer from '../Footer/Footer';
import { apiUrl } from '../../config/api';

const Device = () => {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    type: '',
    name: '',
    client_id: '',
    description: '',
    cost: '',
    under_warranty: false,
    status: 'in_progress',
    image: null,
    drop_off_date: '',
    delivery_date: '',
    paye: false,
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // 🔹 Charger les clients (ne pas toucher cette partie)
  useEffect(() => {
    fetch(apiUrl('/api/clients'), { cache: 'no-store' })
      .then(res => res.json())
      .then(data => setClients(data))
      .catch(err => console.error('Erreur chargement clients:', err));
  }, []);

  // 🔹 Gestion des changements de champs
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setForm({ ...form, image: files[0] });
    } else if (type === 'checkbox') {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleWarrantyChange = (e) => {
    const value = e.target.value === 'oui';
    setForm({ ...form, under_warranty: value, cost: value ? '' : form.cost });
  };

  const handlePayeChange = (e) => {
    const value = e.target.value === 'oui';
    setForm({ ...form, paye: value });
  };

  // 🔹 Soumission du formulaire avec le token correct
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    // ✅ Utiliser le même token que dans DeviceList
    const token = localStorage.getItem('token'); 

    if (!token) {
      setError("❌ Utilisateur non authentifié.");
      return;
    }

    const formData = new FormData();
    formData.append('type', form.type);
    formData.append('name', form.name);
    formData.append('client_id', Number(form.client_id));
    formData.append('description', form.description);
    formData.append('under_warranty', form.under_warranty ? 1 : 0);
    formData.append('status', form.status);
    formData.append('drop_off_date', form.drop_off_date);
    formData.append('delivery_date', form.delivery_date);
    formData.append('paye', form.paye ? 1 : 0);

    if (!form.under_warranty && form.cost !== '') {
      formData.append('cost', form.cost);
    }

    if (form.image) {
      formData.append('image', form.image);
    }

    try {
      const response = await fetch(apiUrl('/api/devices'), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: formData,
      });

      const contentType = response.headers.get('content-type');
      const data = contentType?.includes('application/json') ? await response.json() : null;

      if (response.ok) {
        setMessage('✅ Appareil ajouté avec succès !');
        setForm({
          type: '',
          name: '',
          client_id: '',
          description: '',
          cost: '',
          under_warranty: false,
          status: 'in_progress',
          image: null,
          drop_off_date: '',
          delivery_date: '',
          paye: false,
        });
      } else if (response.status === 401) {
        setError('❌ Utilisateur non authentifié. Veuillez vous reconnecter.');
      } else {
        setError(data?.message || '❌ Une erreur est survenue.');
      }
    } catch (err) {
      console.error('Erreur soumission:', err);
      setError('❌ Erreur serveur ou réseau.');
    }
  };

  return (
    <div className="add-device-page">
      <div className="add-device-container">
        <h2>Ajouter un appareil en panne</h2>
        <form onSubmit={handleSubmit} className="add-device-form">

          <input
            type="text"
            name="type"
            placeholder="Type de l'appareil"
            value={form.type}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="name"
            placeholder="Nom ou modèle"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            name="client_id"
            value={form.client_id}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner un client</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.nom} {client.prenom}
              </option>
            ))}
          </select>

          <textarea
            name="description"
            placeholder="Description de la panne"
            value={form.description}
            onChange={handleChange}
            required
          ></textarea>

          <label>
            Sous garantie :
            <select
              name="under_warranty"
              value={form.under_warranty ? 'oui' : 'non'}
              onChange={handleWarrantyChange}
            >
              <option value="non">Non</option>
              <option value="oui">Oui</option>
            </select>
          </label>

          {!form.under_warranty && (
            <input
              type="number"
              name="cost"
              placeholder="Coût estimé"
              value={form.cost}
              onChange={handleChange}
              required
            />
          )}

          <label>
            Payé :
            <select
              name="paye"
              value={form.paye ? 'oui' : 'non'}
              onChange={handlePayeChange}
            >
              <option value="non">Non</option>
              <option value="oui">Oui</option>
            </select>
          </label>

          <label>Date de remise :</label>
          <input
            type="date"
            name="drop_off_date"
            value={form.drop_off_date}
            onChange={handleChange}
            required
          />

          <label>Date de livraison estimée :</label>
          <input
            type="date"
            name="delivery_date"
            value={form.delivery_date}
            onChange={handleChange}
          />

          <label>Ajouter photo d'appareil</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*"
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="in_progress">En cours</option>
            <option value="fixable">Réparable</option>
            <option value="unfixable">Irréparable</option>
          </select>

          <button type="submit">Ajouter</button>
        </form>

        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
      </div>
      <Footer />
    </div>
  );
};

export default Device;
