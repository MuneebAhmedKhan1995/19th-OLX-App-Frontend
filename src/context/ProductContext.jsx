import React, { createContext, useState } from 'react';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Categories', icon: 'fas fa-th' },
    { id: 'electronics', name: 'Electronics', icon: 'fas fa-mobile-alt' },
    { id: 'cars', name: 'Cars', icon: 'fas fa-car' },
    { id: 'furniture', name: 'Furniture', icon: 'fas fa-couch' },
    { id: 'property', name: 'Property', icon: 'fas fa-home' },
    { id: 'jobs', name: 'Jobs', icon: 'fas fa-briefcase' },
    { id: 'services', name: 'Services', icon: 'fas fa-tools' },
    { id: 'clothing', name: 'Clothing', icon: 'fas fa-tshirt' },
  ]);

  const fetchProducts = () => {
    const mockProducts = [
      {
        id: 1,
        title: 'iPhone 13 Pro Max',
        price: 999,
        category: 'electronics',
        description: 'Brand new iPhone 13 Pro Max, 256GB, Sierra Blue',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSohYdQN-_CLevceOYSD5njrpO_MHwfq8t0Rg&s',
        location: 'New York',
        seller: { id: 1, name: 'Sir Fahad Jamali' },
        createdAt: new Date(),
      },
      {
        id: 2,
        title: '2018 Toyota Camry',
        price: 18500,
        category: 'cars',
        description: 'Low mileage, well maintained Toyota Camry',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXWZUwWi1KmmX4aYMLXxwauRfMD4Ii0djudQ&s',
        location: 'Los Angeles',
        seller: { id: 2, name: 'Muneeb Ahmed Khan' },
        createdAt: new Date(Date.now() - 86400000),
      },
      {
        id: 3,
        title: 'Leather Sofa',
        price: 450,
        category: 'furniture',
        description: 'Genuine leather sofa in excellent condition',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi4SlDsscvyuMzs_bh9Ot4KzakhjOXJKZNFg&s',
        location: 'Chicago',
        seller: { id: 3, name: 'Hina Altaf' },
        createdAt: new Date(Date.now() - 172800000),
      },
      {
        id: 4,
        title: 'Designer Handbag',
        price: 200,
        category: 'clothing',
        description: 'Authentic designer handbag, lightly used',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRxuX8MW86H5hIrD8Uc4AWoRI6YoUpwSh76Q&s',
        location: 'Miami',
        seller: { id: 4, name: 'Sarah William' },
        createdAt: new Date(Date.now() - 259200000),
      },
    ];
    setProducts(mockProducts);
  };

  const fetchCategories = () => {
    // Already set in state
  };

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: products.length + 1,
      createdAt: new Date(),
      seller: { id: 1, name: 'Current User' },
    };
    setProducts([...products, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{
      products,
      categories,
      fetchProducts,
      fetchCategories,
      addProduct,
      updateProduct,
      deleteProduct
    }}>
      {children}
    </ProductContext.Provider>
  );
};