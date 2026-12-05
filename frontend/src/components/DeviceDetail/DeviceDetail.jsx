import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DeviceDetail.css';
import { apiUrl, storageUrl } from '../../config/api';

const statusLabels = {
  in_progress: 'En cours',
  fixable: 'Réparable',
  unfixable: 'Irréparable',
};

const DeviceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const role = (localStorage.getItem('role') || '').toLowerCase();
  const userId = Number(localStorage.getItem('user_id'));
  const token = localStorage.getItem('authToken');

  useEffect(() => {
    const fetchDevice = async () => {
      try {
        const res = await fetch(apiUrl(`/api/devices/${id}`), {
          headers: {
            Accept: 'application/json',
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });

        if (!res.ok) throw new Error('Erreur lors du chargement de l\'appareil');

        const data = await res.json();
        const foundDevice = data.device || data;
        setDevice(foundDevice);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDevice();
  }, [id, token]);

  const handleDelete = async () => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet appareil ?')) return;

    try {
      const res = await fetch(apiUrl(`/api/devices/${device.id}`), {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      if (!res.ok) throw new Error('Impossible de supprimer l\'appareil');

      const data = await res.json();
      alert(data.message || 'Appareil supprimé avec succès');
      navigate('/device-list');
    } catch (err) {
      console.error(err);
      alert(err.message || 'Erreur serveur');
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!device) return <p>Aucun détail trouvé</p>;

  const canEdit = role === 'admin' || role === 'employe';
  const isOwner = role === 'client' && userId === device.client_id;
  const imageUrl = device.image ? storageUrl(device.image) : null;

  return (
    <div className="device-list">
      <div className="device-list-container">
        <h2>Détails de l'appareil</h2>

        {imageUrl && (
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <img src={imageUrl} alt={device.name} style={{ maxWidth: '300px', borderRadius: '8px' }} />
          </div>
        )}

        <p><strong>Nom :</strong> {device.name}</p>
        <p><strong>Type :</strong> {device.type}</p>
        <p><strong>Status :</strong> {statusLabels[device.status] || device.status}</p>
        <p><strong>Client :</strong> {device.client ? `${device.client.nom} ${device.client.prenom}` : 'Inconnu'}</p>
        <p><strong>Garantie :</strong> {device.under_warranty ? 'Oui' : 'Non'}</p>
        {!device.under_warranty && <p><strong>Coût :</strong> {device.cost || '—'}</p>}
        <p><strong>Description :</strong> {device.description || '—'}</p>
        <p><strong>Date d'ajout :</strong> {device.created_at ? new Date(device.created_at).toLocaleDateString() : '—'}</p>
        <p><strong>Date de fixation :</strong> {device.drop_off_date ? new Date(device.drop_off_date).toLocaleDateString() : '—'}</p>
        <p><strong>Date de livraison :</strong> {device.delivery_date ? new Date(device.delivery_date).toLocaleDateString() : '—'}</p>
        <p><strong>Payé :</strong> {device.paye ? 'Oui' : 'Non'}</p>

        <button className="return" onClick={() => navigate('/device-list')}>Retour à la liste</button>

        {canEdit && (
          <>
            <button className="edit" onClick={() => navigate(`/devices/edit/${device.id}`)} style={{ marginLeft: '10px' }}>
              Modifier
            </button>
            <button className="delete" onClick={handleDelete} style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DeviceDetail;
