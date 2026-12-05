import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ProductList.css";
import { apiUrl, storageUrl } from "../../config/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("authToken");
  const role = (localStorage.getItem("role") || "client").toLowerCase();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(apiUrl("/api/products"), {
          headers: {
            Accept: "application/json",
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });

        if (res.status === 401) throw new Error("❌ Utilisateur non authentifié.");
        if (!res.ok) throw new Error("Erreur lors du chargement des produits");

        const data = await res.json();
        const productsData = data.products || data;
        setProducts(Array.isArray(productsData) ? productsData : []);
      } catch (err) {
        console.error(err);
        setError(err.message || "Erreur serveur");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [token]);

  return (
    <div className="product-list-page">
      <div className="product-list-container">
        <h2>Liste des Produits</h2>

        {/* Loading message */}
        {loading && <p className="loading-text">Chargement des produits...</p>}

        {/* Error message */}
        {error && <p className="error-msg">{error}</p>}

        {/* Product list or no products message */}
        {!loading && !error && (
          <>
            {products.length > 0 ? (
              <div className="product-grid">
                {products.map((prod) => (
                  <div key={prod.id} className="product-card">
                    {prod.image ? (
                      <Link to={`/products/${prod.id}`}>
                        <img
                          src={storageUrl(prod.image)}
                          alt={prod.name}
                        />
                      </Link>
                    ) : (
                      <div className="no-image">Pas d'image</div>
                    )}
                    <div className="card-content">
                      <h3>{prod.name}</h3>
                      <p className="price">Prix : {prod.price} TND</p>
                      <p className="description">{prod.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-product-container">
                <p className="no-product-text">Aucun produit trouvé.</p>
              </div>
            )}
          </>
        )}

        {/* Add Product Button (visible to admin and employee) */}
        {(role === "admin" || role === "employe") && (
          <div className="add-btn-container">
            <Link to="/add-product" className="add-product-btn">
              Ajouter un produit
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
