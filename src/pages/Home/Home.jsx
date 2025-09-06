import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

const Home = () => {
  const { products, categories, fetchProducts, fetchCategories } = useContext(ProductContext);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products.slice(0, 12));
    } else {
      setFilteredProducts(
        products.filter(p => p.category === selectedCategory).slice(0, 12)
      );
    }
  }, [products, selectedCategory]);

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Buy and Sell everything from used cars to mobile phones and computers</h1>
          <p>Search through thousands of classifieds and find great deals</p>
        </div>
      </div>

      <div className="categories-section">
        <h2>Popular Categories</h2>
        <div className="categories-grid">
          {categories.map(category => (
            <div 
              key={category.id} 
              className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <i className={category.icon}></i>
              <span>{category.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="featured-products">
        <div className="section-header">
          <h2>Latest Products</h2>
          <Link to="/products" className="view-all">View All</Link>
        </div>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;