import React, { useContext, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProductContext } from '../../context/ProductContext';
import { AuthContext } from '../../context/AuthContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useContext(ProductContext);
  const { user } = useContext(AuthContext);
  const [activeImage, setActiveImage] = useState(0);
  
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    return <div className="product-not-found">Product not found</div>;
  }
  
  const images = [
    product.image,
    'https://via.placeholder.com/400x300?text=Image+2',
    'https://via.placeholder.com/400x300?text=Image+3'
  ];
  
  const isOwner = user && user.id === product.seller.id;

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-images">
          <div className="main-image">
            <img src={images[activeImage]} alt={product.title} />
          </div>
          <div className="image-thumbnails">
            {images.map((image, index) => (
              <div 
                key={index} 
                className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
        
        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="product-price">${product.price}</p>
          <div className="product-meta">
            <span className="location">
              <i className="fas fa-map-marker-alt"></i>
              {product.location}
            </span>
            <span className="date">
              <i className="fas fa-calendar"></i>
              {new Date(product.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          <div className="seller-info">
            <h3>Seller Information</h3>
            <div className="seller-details">
              <div className="seller-avatar">
                <i className="fas fa-user-circle"></i>
              </div>
              <div className="seller-name">
                <h4>{product.seller.name}</h4>
                <p>Member since 2022</p>
              </div>
            </div>
          </div>
          
          <div className="product-actions">
            {isOwner ? (
              <>
                <Link to={`/edit-product/${product.id}`} className="btn btn-primary">
                  <i className="fas fa-edit"></i> Edit Product
                </Link>
                <button className="btn btn-danger">
                  <i className="fas fa-trash"></i> Delete Product
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-primary">
                  <i className="fas fa-comment"></i> Chat with Seller
                </button>
                <button className="btn btn-secondary">
                  <i className="fas fa-phone"></i> Call Seller
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;