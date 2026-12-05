import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./programs.css";
import { apiUrl, storageUrl } from "../../config/api";

const Programs = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(apiUrl("/api/products"), {
          headers: {
            Accept: "application/json",
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        });
        const data = await res.json();
        const productsData = data.products || data;
        setProducts(Array.isArray(productsData) ? productsData : []);
      } catch (err) {
        console.error("Erreur fetch produits :", err);
      }
    };
    fetchProducts();
  }, [token]);

  return (
    <div className="programs" id="programs">
      <h2>Nos Produits</h2>
      <div className="program-list">
        {products.slice(0, 3).map((prod) => (
          <div key={prod.id} className="program-card" onClick={() => navigate(`/products/${prod.id}`)}>
            {prod.image ? (
              <img src={storageUrl(prod.image)} alt={prod.name} />
            ) : (
              <div className="no-image">Pas d'image</div>
            )}
            <p className="product-name">{prod.name}</p>
          </div>
        ))}
      </div>

      <div className="products-btn-wrapper">
        <button className="view-all-btn" onClick={() => navigate("/products")}>
          Voir tous les produits
        </button>
      </div>
    </div>
  );
};

export default Programs;
