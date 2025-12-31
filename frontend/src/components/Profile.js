import React, { useEffect, useState, useRef } from 'react';

const Profile = () => {
  const [userInfo, setUserInfo] = useState({
    userId: '',
    name: '',
    photoUrl: '',
    phone: '',
    email: '',
  });
  const [avatarPreview, setAvatarPreview] = useState('');
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [usernameError, setUsernameError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8001/api/users/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'satoken': localStorage.getItem("satoken")
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('未登录或请求失败');
        return res.json();
      })
.then(resData => {
  console.log(resData);
  const user = resData.data;  

  setUserInfo({
    userId: user.userId || '',
    name: user.name || '',
    photoUrl: user.photoUrl || '',
    phone: user.phone || '',
    email: user.email || '',
  });
  setAvatarPreview(user.photoUrl || '');
})

      .catch(err => {
        setMessage(err.message || '加载用户信息失败');
      });
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const triggerFileSelect = () => fileInputRef.current.click();

  const checkUsernameUnique = async (name) => {
    if (!name) return false;
    try {
      const res = await fetch(
        `http://localhost:8001/api/users/check-username?username=${encodeURIComponent(name)}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'satoken': localStorage.getItem("satoken"), 
          },
        }
      );
      if (!res.ok) throw new Error("请求失败");
      const data = await res.json();
      return data.data === true;
    } catch (err) {
      console.error("检查用户名唯一性失败:", err);
      return false; 
    }
  };

  const handleUsernameChange = async (e) => {
    const newName = e.target.value.trim();
    setUserInfo({ ...userInfo, name: newName });

    if (!newName) {
      setUsernameError('用户名不能为空');
      return;
    }

    const isUnique = await checkUsernameUnique(newName);
    setUsernameError(isUnique ? '' : '用户名已被占用');
  };


  const handleSubmit = () => {
    if (usernameError) {
      setMessage('请先修正表单错误');
      return;
    }
    if (!userInfo.name) {
      setMessage('用户名不能为空');
      return;
    }

    setLoading(true);
    const updatedInfo = {
      userId: userInfo.userId,
      name: userInfo.name,
      photoUrl: avatarPreview,
      phone: userInfo.phone,
      email: userInfo.email,
    };

    fetch('http://localhost:8001/api/users/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'satoken': localStorage.getItem("satoken")
      },
      body: JSON.stringify(updatedInfo),
    })
      .then(res => {
        if (res.ok) {
          setMessage('更新成功');
        } else {
          return res.text().then(text => { throw new Error(text); });
        }
      })
      .catch(err => setMessage(err.message || '更新失败'))
      .finally(() => setLoading(false));
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: '#4ea8de', marginBottom: 24 }}>个人信息</h2>

      <div style={avatarSectionStyle}>
        <img
          src={avatarPreview || 'https://via.placeholder.com/120?text=头像'}
          alt="头像"
          style={avatarStyle}
          onClick={triggerFileSelect}
          title="点击上传头像"
        />
        <div
          style={uploadTextStyle}
          onClick={triggerFileSelect}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && triggerFileSelect()}
        >
          上传头像
        </div>
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleAvatarChange}
        />
      </div>

      <label style={labelStyle}>用户ID（不可修改）</label>
      <input
        type="text"
        value={userInfo.userId}
        disabled
        style={inputStyleDisabled}
      />

      <label style={labelStyle}>用户名</label>
      <input
        type="text"
        value={userInfo.name}
        onChange={handleUsernameChange}
        style={usernameError ? inputStyleError : inputStyle}
      />
      {usernameError && <div style={errorTextStyle}>{usernameError}</div>}

      <label style={labelStyle}>手机号</label>
      <input
        type="text"
        value={userInfo.phone}
        onChange={e => setUserInfo({ ...userInfo, phone: e.target.value })}
        style={inputStyle}
      />

      <label style={labelStyle}>邮箱</label>
      <input
        type="email"
        value={userInfo.email}
        onChange={e => setUserInfo({ ...userInfo, email: e.target.value })}
        style={inputStyle}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={buttonStyle}
      >
        {loading ? '保存中...' : '保存修改'}
      </button>

      {message && <p style={{ marginTop: 16, color: '#7ea8ff' }}>{message}</p>}
    </div>
  );
};

const containerStyle = {
  maxWidth: 600,
  margin: '40px auto',
  background: 'rgba(255 255 255 / 0.9)',
  padding: 32,
  borderRadius: 24,
  boxShadow: '0 10px 28px rgba(0 0 0 / 0.05)',
  fontFamily: "'Inter', sans-serif",
  color: '#4a4a4a',
};

const avatarSectionStyle = { textAlign: 'center', marginBottom: 24 };
const uploadTextStyle = {
  marginTop: 8,
  color: '#4ea8de',
  cursor: 'pointer',
  fontWeight: 600,
  userSelect: 'none',
};
const avatarStyle = {
  width: 120,
  height: 120,
  borderRadius: '50%',
  objectFit: 'cover',
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(126,168,255,0.3)',
};
const labelStyle = { display: 'block', marginBottom: 6, fontWeight: 600 };
const inputStyle = {
  width: '100%',
  padding: 12,
  fontSize: 16,
  marginBottom: 20,
  borderRadius: 16,
  border: '1.8px solid #a0b2c0',
  outline: 'none',
  boxSizing: 'border-box',
  color: '#4a4a4a',
};
const inputStyleDisabled = { ...inputStyle, backgroundColor: '#e7f0fd', cursor: 'not-allowed' };
const inputStyleError = { ...inputStyle, borderColor: '#ff4d4f' };
const errorTextStyle = { color: '#ff4d4f', marginTop: -16, marginBottom: 16, fontSize: 14 };
const buttonStyle = {
  width: '100%',
  padding: 16,
  fontSize: 18,
  borderRadius: 16,
  border: 'none',
  backgroundColor: '#7ea8ff',
  color: 'white',
  fontWeight: 600,
  cursor: 'pointer',
  boxShadow: '0 6px 16px rgba(126, 168, 255, 0.5)',
  transition: 'background-color 0.3s ease, transform 0.2s ease',
};

export default Profile;
