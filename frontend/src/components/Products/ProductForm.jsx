import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Product.css";
import { apiUrl } from "../../config/api";

const ProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("description", description);
    formData.append("category", category);

    if (image) {
      formData.append("image", image);
    }

    // Debug pour vérifier FormData
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      const res = await fetch(apiUrl("/api/products"), {
        method: "POST",
        body: formData, // Ne pas définir Content-Type manuellement
      });

      if (res.ok) {
        const data = await res.json();
        alert("✅ Produit ajouté avec succès !");
        console.log("Produit créé :", data);
        navigate("/products");
      } else {
        const errorData = await res.json();
        console.error("❌ Erreur API :", errorData);
        alert("Erreur : " + JSON.stringify(errorData));
      }
    } catch (err) {
      console.error("⚠️ Erreur de connexion :", err);
      alert("Impossible de contacter le serveur.");
    }
  };

  return (
    <div className="product-form-page">
      <div className="product-form-card">
        <h2>Ajouter un Produit</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Nom du produit</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Prix (TND)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Stock disponible</label>
            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Catégorie</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">-- Choisir une catégorie --</option>
              <option value="accessoire">Accessoire</option>
              <option value="telephone">Téléphone</option>
              <option value="chargeur">Chargeur</option>
            </select>
          </div>

          <div>
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />
          </div>

          <div>
            <label>Image du produit</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>

          <button type="submit" className="btn-primary">
            ➕ Ajouter le produit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
