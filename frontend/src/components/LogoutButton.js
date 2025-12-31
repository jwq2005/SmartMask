import React from 'react';
import { useNavigate } from 'react-router-dom';

const LogoutButton = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    onLogout();
    navigate('/login');
  };

  return (
    <button onClick={handleLogout} style={{
      padding: '8px 16px',
      backgroundColor: '#fec0a5ff',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      marginTop: '20px',
    }}>
      退出登录
    </button>
  );
};

export default LogoutButton;
