import React, { useState } from "react";
import axios from "axios";
import "./TicketForm.css";
import { API_BASE_URL } from "../../config/api";

const API_BASE = API_BASE_URL;

const TicketForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    device: "",
    problem: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [downloading, setDownloading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setPdfUrl("");

    try {
      const res = await fetch(`${API_BASE}/api/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("🎟️ Ticket créé avec succès !");
        setPdfUrl(data.pdf_url || "");
        setFormData({ name: "", email: "", phone: "", device: "", problem: "" });
      } else {
        setError(data.message || "❌ Erreur lors de la création du ticket");
      }
    } catch (err) {
      setError("❌ Erreur serveur");
      console.error(err);
    }
  };

  // -------- EXPORT EXCEL (robuste: Bearer OU cookies Sanctum) ----------
  const handleExportExcel = async () => {
    setError("");
    setDownloading(true);

    try {
      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("authToken") ||
        localStorage.getItem("bearer");

      // 1) si tu utilises Sanctum (cookies), on prépare le cookie CSRF (pas obligatoire pour GET, mais safe)
      try {
        await axios.get(`${API_BASE}/sanctum/csrf-cookie`, { withCredentials: true });
      } catch (_) {
        // ignore si non nécessaire
      }

      // 2) appel export — supporte Bearer (si présent) + cookies (withCredentials)
      const res = await axios.get(`${API_BASE}/api/tickets/export`, {
        responseType: "blob",
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        validateStatus: () => true, // on gère nous-même les erreurs pour lire le body
      });

      if (res.status !== 200) {
        // Essaye de lire l’erreur renvoyée par l’API même si c’est un blob
        try {
          const text = await res.data.text();
          console.error("Export error body:", text);
          setError(`❌ Export échoué (${res.status}). ${text || "Vérifie l'authentification et la route."}`);
        } catch {
          setError(`❌ Export échoué (${res.status}). Vérifie l'authentification et la route.`);
        }
        return;
      }

      // Récupère un nom de fichier si présent
      let filename = "tickets.xlsx";
      const dispo = res.headers["content-disposition"];
      if (dispo && dispo.includes("filename=")) {
        const match = dispo.match(/filename="?(.+?)"?($|;)/i);
        if (match?.[1]) filename = match[1];
      }

      // Déclenche le téléchargement
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Erreur export Excel:", err);
      setError("❌ Erreur export. Regarde la console (Network) pour le statut.");
    } finally {
      setDownloading(false);
    }
  };
  // --------------------------------------------------------------------

  return (
    <div className="ticket-page">
      <div className="ticket-container">
        <h2>Créer un Ticket</h2>

        <form className="ticket-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Téléphone</label>
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Appareil</label>
            <input type="text" name="device" value={formData.device} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Problème</label>
            <textarea name="problem" value={formData.problem} onChange={handleChange} required />
          </div>

          <button type="submit">Soumettre Ticket</button>
        </form>

        <button
          type="button"
          onClick={handleExportExcel}
          disabled={downloading}
          style={{
            backgroundColor: downloading ? "#9e9e9e" : "green",
            color: "white",
            marginTop: "10px",
            padding: "10px",
            borderRadius: "5px",
            cursor: downloading ? "not-allowed" : "pointer",
          }}
          title="Télécharger tous les tickets en Excel"
        >
          {downloading ? "Téléchargement…" : " Télécharger tous les tickets en Excel"}
        </button>

        {success && <p className="success-msg">{success}</p>}
        {error && <p className="error-msg">{error}</p>}

        {pdfUrl && (
          <div className="pdf-preview">
            <h3>Votre ticket PDF :</h3>
            <iframe src={pdfUrl} width="100%" height="600px" title="Ticket PDF" />
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
              Ouvrir dans un nouvel onglet
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketForm;
