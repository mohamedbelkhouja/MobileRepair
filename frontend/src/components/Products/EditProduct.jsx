import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EditProduct.css";
import { apiUrl } from "../../config/api";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(apiUrl(`/api/products/${id}`), {
          headers: {
            Accept: "application/json",
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });

        if (!res.ok) throw new Error("Erreur lors du chargement du produit");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || "Erreur serveur");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(apiUrl(`/api/products/${id}`), {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
        body: JSON.stringify(product),
      });

      if (!res.ok) throw new Error("Erreur lors de la modification du produit");

      alert("Produit modifié avec succès !");
      navigate("/products");
    } catch (err) {
      alert(err.message || "Erreur serveur");
    }
  };

  if (loading) return <p className="text-center mt-10">Chargement du produit...</p>;
  if (error) return <p className="error-msg">{error}</p>;
  if (!product) return <p className="text-center mt-10">Produit non trouvé</p>;

  return (
    <div className="edit-product-page">
      <div className="edit-product-container">
        <h2>Modifier le produit</h2>
        <form className="edit-product-form" onSubmit={handleSubmit}>
          <label>
            Nom du produit
            <input type="text" name="name" value={product.name || ""} onChange={handleChange} />
          </label>
          <label>
            Prix
            <input type="number" name="price" value={product.price || ""} onChange={handleChange} />
          </label>
          <label>
            Catégorie
            <input type="text" name="category" value={product.category || ""} onChange={handleChange} />
          </label>
          <label>
            Description
            <textarea name="description" value={product.description || ""} onChange={handleChange} />
          </label>
          <button type="submit">Modifier</button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
