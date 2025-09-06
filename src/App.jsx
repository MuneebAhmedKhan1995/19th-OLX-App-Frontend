import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import ProductList from './pages/Products/ProductList';
import ProductDetail from './pages/Products/ProductDetail';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Profile from './pages/Profile/Profile';
import AddEditProduct from './pages/AddEditProduct/AddEditProduct';
import ChatList from './components/Chat/ChatList';
import ChatBox from './components/Chat/ChatBox';
import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ProductProvider>
          <div className="App">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/add-product" element={<AddEditProduct />} />
                <Route path="/edit-product/:id" element={<AddEditProduct />} />
                <Route path="/chats" element={<ChatList />} />
                <Route path="/chat/:userId" element={<ChatBox />} />
              </Routes>
            </main>
          </div>
        </ProductProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;