// components/ProductCard/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Product.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image || '/placeholder-image.jpg'} alt={product.title} />
        <div className="product-price">${product.price}</div>
      </div>
      <div className="product-details">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-meta">
          <span className="product-location">{product.location}</span>
          <span className="product-date">{new Date(product.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <Link to={`/product/${product.id}`} className="product-link"></Link>
    </div>
  );
};

export default ProductCard;