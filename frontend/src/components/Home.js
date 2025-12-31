import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home({ userId, userName }) {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleQuickChat = () => {
    navigate('/chat/1'); 
  };

  return (
    <div className="home-container">
      <div className="home-main">
        {userId ? (
          <>
            <h1>欢迎回来，{userName}</h1>
            <p>打造你的专属 AI 助手。</p>
            <button className="login-button" onClick={handleQuickChat}>
              立即体验
            </button>
          </>
        ) : (
          <>
            <h1>欢迎使用智能助手</h1>
            <p>打造你的专属 AI 助手。</p>
            <button className="login-button" onClick={handleLoginClick}>
              登录
            </button>
          </>
        )}
      </div>
    </div>
  );
}


export default Home;
