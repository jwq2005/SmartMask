import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginRegisterPage.css';

const LoginRegisterPage = ({ onLoginSuccess }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');
  const [message, setMessage] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const navigate = useNavigate();

  const checkUsernameUnique = async (username) => {
    if (!username) return false;
    try {
      const res = await fetch(
        `http://localhost:8001/api/users/check-username?username=${encodeURIComponent(username)}`,
        { method: 'GET' }
      );
      const data = await res.json();
      return data.data; 
    } catch {
      return false;
    }
  };

  const handleUsernameChange = async (e) => {
    const newName = e.target.value.trim();
    setName(newName);

    if (!newName) {
      setUsernameError('用户名不能为空');
      return;
    }

    if (mode === 'register') {
      const isUnique = await checkUsernameUnique(newName);
      setUsernameError(isUnique ? '' : '用户名已被占用');
    } else {
      setUsernameError('');
    }
  };

  const handleSubmit = async (e) => {
  if (e) e.preventDefault();

  if (mode === 'register' && usernameError) {
    setMessage('请先修正表单错误');
    return;
  }

  if (!name) {
    setMessage('用户名不能为空');
    return;
  }
  if (!password) {
    setMessage('密码不能为空');
    return;
  }

  setMessage('');

  if (mode === 'login') {
    await loginUser(name, password);
  } else {
    try {
      const res = await fetch('http://localhost:8001/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
      });
      const data = await res.json();
      if (data.code === 200) {
        setMessage('注册成功，正在自动登录...');
        await loginUser(name, password);
      } else {
        setMessage(data.msg || '注册失败');
      }
    } catch (error) {
      setMessage('网络错误，请稍后重试');
      console.error(error);
    }
  }
};


const loginUser = async (username, pwd) => {
  try {
    const checkRes = await fetch(`http://localhost:8001/api/users/check-username?username=${encodeURIComponent(username)}`);
    const checkData = await checkRes.json();
    if (checkData.code === 200 && checkData.data === true) {
      setMessage('用户不存在，请先注册');
      return;
    }

    const res = await fetch('http://localhost:9001/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: username, password: pwd }),
    });
    const data = await res.json();

    if (data.code === 200 && data.data?.isLogin) {
      const tokenValue = data.data?.tokenValue;
      if (tokenValue) localStorage.setItem('satoken', tokenValue);
      onLoginSuccess(data.data.loginId, username);
      navigate('/');
    } else {
      setMessage(data.msg || '密码错误');
    }
  } catch (error) {
    setMessage('登录失败，请稍后重试');
    console.error(error);
  }
};



  return (
    <div className="login-container">
      <div className="login-overlay" />
      <div className="login-card">
        <h2>{mode === 'login' ? '用户登录' : '用户注册'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="login-input"
            type="text"
            placeholder="用户名"
            value={name}
            onChange={handleUsernameChange}
          />
          {usernameError && <div className="login-error">{usernameError}</div>}
          <input
            className="login-input"
            type="password"
            placeholder="密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="login-button">
            {mode === 'login' ? '登录' : '注册'}
          </button>
        </form>
        <p className="login-toggle-text">
          {mode === 'login' ? '没有账号？' : '已有账号？'}{' '}
          <span
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              setMessage('');
              setUsernameError('');
            }}
            className="login-toggle-link"
          >
            点击切换
          </span>
        </p>
        {message && <p className="login-message">{message}</p>}
      </div>
    </div>
  );
};

export default LoginRegisterPage;
