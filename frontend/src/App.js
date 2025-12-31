import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import ChatPage from './components/ChatPage';
import Mask from './components/Mask';
import AllMask from './components/AllMasks';
import SideBar from './components/SideBar';
import Home from './components/Home';
import LoginRegisterPage from './components/LoginRegisterPage';
import Profile from './components/Profile';
import OrderPage from './components/OrderPage';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState(null);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const id = localStorage.getItem('userId');
    const name = localStorage.getItem('userName');
    if (id && id !== 'null') {
      setUserId(id);
    } else {
      setUserId(null);
    }
    if (name && name !== 'null') {
      setUserName(name);
    } else {
      setUserName(null);
    }
    setIsAuthChecked(true);  
  }, []);

  useEffect(() => {
    if (isAuthChecked && !userId) {
      navigate('/login');
    }
  }, [isAuthChecked, userId, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    setUserId(null);
    setUserName(null);
  };

  if (!isAuthChecked) {
    return null; 
  }

  return (
    <div className="container" style={{ display: 'flex' }}>
      {userId && <SideBar onLogout={handleLogout} />}

      <div className="main-content" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home userId={userId} userName={userName} />} />
          <Route
            path="/login"
            element={
              <LoginRegisterPage
                onLoginSuccess={(id, name) => {
                  localStorage.setItem('userId', id);
                  localStorage.setItem('userName', name);
                  setUserId(id);
                  setUserName(name);
                  navigate('/');
                }}
              />
            }
          />
          {userId && (
            <>
              <Route path="/mask" element={<Mask />} />
              <Route path="/chat/:id" element={<ChatPage userId={userId} />} />
              <Route path="/allmask" element={<AllMask />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/orders" element={<OrderPage />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/:productId" element={<ProductDetail />} />

            </>
          )}
        </Routes>
      </div>
    </div>
  );
}

export default AppWrapper;
