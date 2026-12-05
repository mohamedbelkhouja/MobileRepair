import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./ProductDetail.css";
import { apiUrl, storageUrl } from "../../config/api";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const role = (localStorage.getItem("role") || "").toLowerCase();
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(apiUrl(`/api/products/${id}`));
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Erreur lors du chargement du produit :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Chargement du produit...</p>;
  if (!product) return <p className="text-center mt-10">Produit non trouvé</p>;

  const handleDelete = async () => {
    if (window.confirm("⚠️ Voulez-vous vraiment supprimer ce produit ?")) {
      try {
        const res = await fetch(apiUrl(`/api/products/${product.id}`), {
          method: "DELETE",
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });
        if (!res.ok) throw new Error("Erreur lors de la suppression du produit");
        alert("Produit supprimé avec succès !");
        navigate("/products");
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-detail-card">
          {product.image ? (
            <img src={storageUrl(product.image)} alt={product.name} />
          ) : (
            <div className="no-image">Pas d'image</div>
          )}
          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="price">Prix : {product.price} TND</p>
            <p className="category">Catégorie : {product.category || "Aucune"}</p>
            <p className="description">{product.description || "Pas de description"}</p>
          </div>
        </div>

        <div className="button-wrapper">
          <Link to="/products" className="btn return-btn">← Retour à la liste</Link>

          {(role === "admin" || role === "employe") && (
            <>
              <button
                className="btn edit-btn"
                onClick={() => navigate(`/edit-product/${product.id}`)}
              >
                Modifier
              </button>

              <button
                className="btn delete-btn"
                onClick={handleDelete}
              >
                Supprimer
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
