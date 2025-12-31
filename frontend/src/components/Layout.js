import React from 'react';
import SideBar from './SideBar';
import Home from './Home';

const Layout = ({ userId, userName, onLogout }) => {
  return (
    <div style={layoutStyle}>
      <SideBar onLogout={onLogout} />
      <main style={mainContentStyle}>
        <Home userId={userId} userName={userName} />
      </main>
    </div>
  );
};

const layoutStyle = {
  display: 'flex',
  height: '100vh',
  width: '100vw',
  background: 'linear-gradient(to right, rgba(229,247,250,1), #c2e9fb)',
  fontFamily: "'Inter', sans-serif",
};

const mainContentStyle = {
  flexGrow: 1,
  marginLeft: 20,
  padding: 40,
  overflowY: 'auto',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  boxSizing: 'border-box',
};

export default Layout;
