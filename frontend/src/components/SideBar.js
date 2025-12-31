import React from 'react';
import chatgpt from "./chatgpt.png";
import mask from "./mask-icon.png";
import chaJian from "./plugin-icon.png";
import tuBiao1 from "./tubiao3.png";
import tuBiao2 from "./tubiao4.png";
import newChat from "./new.png";
import { useNavigate } from 'react-router-dom';

const SideBar = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleMaskClick = () => {
    navigate(`/mask`);
  };

  const handleNewChat = () => {
  const randomId = Math.floor(Math.random() * 17) + 1; 
  navigate(`/chat/${randomId}`);
};


  return (
    <div style={sidebarStyle}>
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <img src={chatgpt} alt="logo" style={{ width: 60, height: 60, marginBottom: 10 }} />
        <h2 style={{ margin: 0, fontSize: 22, color: '#7aa7f7' }}>智能助手</h2>
        <p style={{ margin: 0, fontSize: 12, color: '#7aa7f7' }}>Build your own AI assistant</p>
      </div>

      <button onClick={handleMaskClick} style={buttonStyle}>
        <img src={mask} alt="面具" style={iconStyle} />
        面具
      </button>

      <button style={buttonStyle}>
        <img src={chaJian} alt="插件" style={iconStyle} />
        插件
      </button>

      <div style={{ display: 'flex', gap: 10, margin: '12px 0' }}>
        <button style={iconButtonStyle}>
          <img src={tuBiao1} alt="图标1" style={{ width: 24, height: 24 }} />
        </button>

        <button style={iconButtonStyle}>
          <img src={tuBiao2} alt="图标2" style={{ width: 24, height: 24 }} />
        </button>
      </div>

      <button onClick={handleNewChat} style={buttonStyle}>
          <img src={newChat} alt="新的聊天" style={iconStyle} />
            新的聊天
      </button>

      <button onClick={() => navigate('/profile')} style={buttonStyle}>
        个人信息
      </button>

      <button onClick={() => navigate('/products')} style={buttonStyle}>
        商城
      </button>

      <button onClick={() => navigate('/orders')} style={buttonStyle}>
        我的订单
      </button>


      <button onClick={onLogout} style={{ ...buttonStyle, marginTop: 'auto'}}>
        退出登录
      </button>
    </div>
  );
};

const sidebarStyle = {
  position: 'relative',
  width: 240,
  height: '100vh',
  backgroundColor: '#fffaf6', 
  padding: 32,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  boxSizing: 'border-box',
  borderRadius: '24px 0 0 24px',
  boxShadow: '3px 0 12px rgba(0,0,0,0.06)',
  fontFamily: "'Inter', sans-serif",
  color: '#4a4a4a',              
  transition: 'background-color 0.3s ease',
};

const buttonStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  padding: '14px 22px',
  marginBottom: 20,
  borderRadius: 16,
  border: '1.8px solid #a0b2c0', 
  backgroundColor: '#e7f0fd',     
  color: '#4a4a4a',
  fontSize: 16,
  fontWeight: '600',
  cursor: 'pointer',
  boxShadow: 'none',
  transition: 'background-color 0.3s ease, border-color 0.3s ease',
};

buttonStyle[':hover'] = {
  backgroundColor: '#d0e4fc',
  borderColor: '#7aa7f7',
};

const iconButtonStyle = {
  ...buttonStyle,
  justifyContent: 'center',
  padding: 16,
  width: 64,
  borderRadius: 20,
  border: '1.8px solid #a0b2c0',
  backgroundColor: '#f3f8ff',
};

iconButtonStyle[':hover'] = {
  backgroundColor: '#d0e4fc',
  borderColor: '#7aa7f7',
};

const iconStyle = {
  width: 28,
  height: 28,
  marginRight: 16,
  filter: 'none',
};

export default SideBar;
