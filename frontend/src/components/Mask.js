import React, { useEffect, useState } from 'react';
import centermask from "./center-mask.png";
import viewAll from "./eye.png";
import quickStart from "./flash.png";
import { useNavigate } from 'react-router-dom';

const Mask = () => {
  const navigate = useNavigate();
  const [masks, setMasks] = useState([]);

  const handleMaskClick = (id) => {
    navigate(`/chat/${id}`);
  };

  const handleAllMaskClick = () => {
    navigate(`/allmask`);
  };

  const handleQuickStart = () => {
    const randomId = Math.floor(Math.random() * 17) + 1;
    navigate(`/chat/${randomId}`);
  };

useEffect(() => {
  document.title = "挑选你的面具";

  fetch('http://localhost:8004/mask', {
  })
    .then(response => {
      if (!response.ok) throw new Error('网络错误');
      return response.json();
    })
    .then(data => {
      if (Array.isArray(data.data)) {
        setMasks(data.data);
      } else {
        setMasks([]);
      }
    })
    .catch(err => console.error('获取面具失败:', err));
}, []);

 

  return (
    <div
      className="maskpage"
      style={{
        maxWidth: '1000px',
        margin: '40px auto',
        padding: '20px',
        fontFamily: "'Inter', sans-serif",
        color: '#0f172a',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          marginBottom: '40px',
          position: 'relative',
        }}
      >
        <h2
          style={{
            color: '#4ea8de',
            fontWeight: 600,
            fontSize: '2.5rem',
            marginBottom: '8px',
          }}
        >
          挑选一个面具
        </h2>
        <p style={{ color: '#64748b', fontSize: '1.2rem' }}>
          现在开始 与面具背后的灵魂思维碰撞
        </p>
        <img
          src={centermask}
          alt="主图片"
          style={{
            width: 145,
            height: 78,
            marginTop: 16,
            filter: 'drop-shadow(0 4px 6px rgba(100,116,139,0.2))',
          }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}
      >
        <button onClick={handleAllMaskClick} style={buttonStyle}>
          <img src={viewAll} alt="查看全部" style={iconStyle} />
          查看全部
        </button>
        <button onClick={handleQuickStart} style={buttonStyle}>
          <img src={quickStart} alt="直接开始" style={iconStyle} />
          直接开始
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))',
          gap: '24px',
        }}
      >
        {masks.length > 0 ? (
          masks.map((mask) => (
            <button
              key={mask.maskId}
              onClick={() => handleMaskClick(mask.maskId)}
              style={maskButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow =
                  '0 16px 36px rgba(100, 200, 200, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow =
                  '0 10px 24px rgba(100, 116, 139, 0.15)';
              }}
            >
              {mask.maskName}
            </button>
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#94a3b8' }}>
            加载中或暂无面具数据...
          </p>
        )}
      </div>
    </div>
  );
};

const buttonStyle = {
  background: 'linear-gradient(135deg, #63cdda, #4ea8de)',
  color: '#fff',
  border: 'none',
  borderRadius: 12,
  padding: '12px 24px',
  fontWeight: '600',
  fontSize: '1rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  boxShadow: '0 4px 12px rgba(20, 115, 178, 0.4)',
  transition: 'background-color 0.3s ease, transform 0.2s ease',
};

const iconStyle = {
  width: 20,
  height: 20,
};

const maskButtonStyle = {
  backgroundColor: '#ffffff',
  color: '#4ea8de',
  border: '2px solid #63cdda',
  borderRadius: 16,
  padding: '16px',
  fontWeight: '600',
  fontSize: '1rem',
  cursor: 'pointer',
  boxShadow: '0 10px 24px rgba(100, 116, 139, 0.15)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
};

export default Mask;
