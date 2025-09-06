import React, { useContext, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ProductContext } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import './ProductList.css';

const ProductList = () => {
  const { products, categories, fetchProducts } = useContext(ProductContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
    const query = searchParams.get('search');
    if (query) setSearchQuery(query);
  }, []);

  useEffect(() => {
    let result = [...products];
    
    if (searchQuery) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    switch(sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }
    
    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, sortBy, priceRange]);

  return (
    <div className="product-list-page">
      <div className="filters-sidebar">
        <h3>Filters</h3>
        
        <div className="filter-group">
          <h4>Category</h4>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <h4>Price Range</h4>
          <div className="price-inputs">
            <input 
              type="number" 
              value={priceRange[0]} 
              onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
              min="0"
            />
            <span>-</span>
            <input 
              type="number" 
              value={priceRange[1]} 
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              min="0"
            />
          </div>
        </div>
        
        <div className="filter-group">
          <h4>Sort By</h4>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
      
      <div className="products-main">
        <div className="products-header">
          <h2>Products {searchQuery && `for "${searchQuery}"`}</h2>
          <p>{filteredProducts.length} products found</p>
        </div>
        
        <div className="products-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="no-products">
            <i className="fas fa-search"></i>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;