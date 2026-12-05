import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './DeviceList.css';
import { apiUrl } from '../../config/api';

const DeviceList = () => {
  const [devices, setDevices] = useState([]);
  const [filteredDevices, setFilteredDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtres admin/employé
  const [filters, setFilters] = useState({
    minCost: '',
    maxCost: '',
    paye: '',
    underWarranty: '',
    status: '',
  });

  // 🔹 Infos utilisateur connecté
  const userId = Number(localStorage.getItem('user_id')); // ID réel de l'utilisateur
  const role = (localStorage.getItem('role') || '').toLowerCase();
  const userNom = localStorage.getItem('nom') || 'Inconnu';
  const token = localStorage.getItem('token'); // 🔑 Récupération du token stocké après login

  console.log('🔑 Utilisateur connecté :', { id: userId, nom: userNom, role, token });

  // 🔹 Récupération des appareils depuis l’API
  useEffect(() => {
    const fetchDevices = async () => {
      try {
        const res = await fetch(apiUrl('/api/devices'), {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`, // ✅ On envoie le token ici
          },
        });

        if (res.status === 401) {
          throw new Error('Utilisateur non authentifié. Merci de vous reconnecter.');
        }
        if (!res.ok) {
          throw new Error('Erreur lors du chargement des appareils');
        }

        const data = await res.json();
        const devicesData = data.devices || data;

        let result = devicesData;

        // 🔹 Si c’est un client, ne garder que ses appareils
        if (role === 'client' && userId) {
          result = devicesData.filter((d) => Number(d.client_id) === userId);
        }

        setDevices(result);
        setFilteredDevices(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchDevices();
    } else {
      setError('Aucun token trouvé. Veuillez vous connecter.');
      setLoading(false);
    }
  }, [userId, role, token]);

  const statusLabels = {
    in_progress: 'En cours',
    fixable: 'Réparable',
    unfixable: 'Irréparable',
  };

  // 🔹 Application des filtres (uniquement admin/employé)
  useEffect(() => {
    if (role === 'client') return; // Pas de filtre pour le client

    let filtered = [...devices];

    if (filters.minCost) filtered = filtered.filter((d) => Number(d.cost) >= Number(filters.minCost));
    if (filters.maxCost) filtered = filtered.filter((d) => Number(d.cost) <= Number(filters.maxCost));
    if (filters.paye) filtered = filtered.filter((d) => (filters.paye === 'oui' ? d.paye : !d.paye));
    if (filters.underWarranty) filtered = filtered.filter((d) => (filters.underWarranty === 'oui' ? d.under_warranty : !d.under_warranty));
    if (filters.status) filtered = filtered.filter((d) => d.status === filters.status);

    setFilteredDevices(filtered);
  }, [filters, devices, role]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="device-list">
      <div className="device-list-container">
        <h2>
          {role === 'admin'
            ? 'Tous les appareils réparés'
            : role === 'employe'
            ? 'Appareils à gérer'
            : 'Mes appareils réparés'}
        </h2>

        {/* Filtres uniquement pour admin/employé */}
        {(role === 'admin' || role === 'employe') && (
          <div className="device-filters">
            <h3>Filtres :</h3>
            <input type="number" name="minCost" placeholder="Coût min" value={filters.minCost} onChange={handleFilterChange} />
            <input type="number" name="maxCost" placeholder="Coût max" value={filters.maxCost} onChange={handleFilterChange} />
            <select name="paye" value={filters.paye} onChange={handleFilterChange}>
              <option value="">Tous</option>
              <option value="oui">Payé</option>
              <option value="non">Non payé</option>
            </select>
            <select name="underWarranty" value={filters.underWarranty} onChange={handleFilterChange}>
              <option value="">Tous</option>
              <option value="oui">Sous garantie</option>
              <option value="non">Hors garantie</option>
            </select>
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">Tous</option>
              <option value="in_progress">En cours</option>
              <option value="fixable">Réparable</option>
              <option value="unfixable">Irréparable</option>
            </select>
          </div>
        )}

        {(!Array.isArray(filteredDevices) || filteredDevices.length === 0) ? (
          <p>Aucun appareil trouvé.</p>
        ) : (
          <ul className="device-list">
            {filteredDevices.map((device) => (
              <li key={device.id} className="device-item">
                <h3>{device.name}</h3>
                <p><strong>Type :</strong> {device.type}</p>
                <p><strong>Status :</strong> {statusLabels[device.status] || device.status}</p>
                {!device.under_warranty && <p><strong>Coût :</strong> {device.cost || '—'}</p>}
                <p><strong>Sous garantie :</strong> {device.under_warranty ? 'Oui' : 'Non'}</p>
                <p><strong>Payé :</strong> {device.paye ? 'Oui' : 'Non'}</p>
                <Link to={`/devices/${device.id}`}>Voir plus de détails</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DeviceList;
