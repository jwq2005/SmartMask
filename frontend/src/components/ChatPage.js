import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Page from './Page';

const sendMessageToChatGPT = async (message) => {
  const apiKey = 'sk-Fm0mkrlzSYBQbjVx7c44667730784e40A36c38333a045a7c';
  const apiUrl = 'https://api.bianxie.ai/v1/chat/completions';

  const fetchWithTimeout = (url, options, timeout = 10000) => {
    return Promise.race([
      fetch(url, options),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('请求超时')), timeout)
      )
    ]);
  };

  try {
    const response = await fetchWithTimeout(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
      }),
    });

    if (!response.ok) throw new Error('请求失败: ' + response.status);

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '无回复内容';
  } catch (error) {
    console.error('与GPT通信失败:', error);
    return `Error: ${error.message}`;
  }
};

const ChatPage = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [pageTitle, setPageTitle] = useState('默认聊天标题');
  const [user, setUser] = useState(null);

  const convCount = messages.length;
  const token = localStorage.getItem('satoken');

  useEffect(() => {
    if (!token) return;

    fetch('http://localhost:8001/api/users/profile', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json', 'satoken': token },
    })
      .then(res => {
        if (!res.ok) throw new Error('未登录或请求失败');
        return res.json();
      })
      .then(resData => setUser(resData.data || null))
      .catch(err => { console.error('获取用户信息失败', err); setUser(null); });
  }, [token]);

  useEffect(() => {
    const fetchPageTitle = async () => {
      try {
        const response = await fetch(`http://localhost:8005/page/${id}`);
        const data = await response.json();
        if (data.success && data.data) {
          const title = data.data.title || data.data.mask?.maskName || '默认聊天标题';
          setPageTitle(title);
          document.title = title;
        }
      } catch (error) {
        console.error('获取页面标题失败:', error);
        setPageTitle('默认聊天标题');
      }
    };
    fetchPageTitle();
  }, [id]);

  const handleSendMessage = async () => {
  if (!input.trim()) return;
  if (!user) {
    alert('未登录，无法发送消息');
    return;
  }

  const userMessage = {
    user: user.name || 'User',
    content: input.trim(),
    timestamp: new Date().toLocaleTimeString(),
    align: 'right',
  };
  setMessages(prev => [...prev, userMessage]);
  setInput('');

  let replyContent = '';
  try {
    replyContent = await sendMessageToChatGPT(userMessage.content);
  } catch (error) {
    console.error('GPT 通信失败:', error);
    replyContent = 'GPT 回复失败';
  }

  const gptMessage = {
    user: 'ChatGPT',
    content: replyContent,
    timestamp: new Date().toLocaleTimeString(),
    align: 'left',
  };
  setMessages(prev => [...prev, gptMessage]);

  try {
    await fetch('http://localhost:8003/conversation/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'satoken': token
      },
      body: JSON.stringify({
        user: { userId: user.userId },
        convContent: userMessage.content,
        answer: replyContent,
        page: { pageId: Number(id) },
        mask: { maskId: Number(id) },
        visitTime: new Date().toISOString(),
      }),
    });
  } catch (error) {
    console.error('保存消息到后端失败:', error);
  }
};


  return (
    <div style={styles.pageWrapper}>
      <div style={styles.chatContainer}>
        <div style={styles.chatWindow}>
          {messages.map((message, index) => (
            <div key={index} style={{ ...styles.chatItem, justifyContent: message.align === 'right' ? 'flex-end' : 'flex-start' }}>
              <div style={{ ...styles.chatContent, backgroundColor: message.align === 'right' ? '#E0F7FA' : '#FFFCDB' }}>
                <div style={styles.chatUser}>{message.user}</div>
                <div style={styles.chatMessage}>{message.content}</div>
                <div style={styles.chatTimestamp}>{message.timestamp}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.inputArea}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="输入消息..."
            onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
            style={styles.inputBox}
          />
          <button onClick={handleSendMessage} style={styles.sendBtn}>发送</button>
        </div>

        <Page selectedMaskId={id} pageTitle={pageTitle} convCount={convCount} />
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: { minHeight: '100vh', background: 'linear-gradient(135deg, #E5F7FA 0%, #C2F0E7 100%)', padding: 24, display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: "'Inter', sans-serif" },
  chatContainer: { width: '80%', maxWidth: 900, height: '85vh', backgroundColor: '#fff', borderRadius: 20, boxShadow: '0 15px 35px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', padding: 24, color: '#0f172a' },
  chatWindow: { flexGrow: 1, overflowY: 'auto', paddingRight: 12, marginBottom: 20 },
  chatItem: { display: 'flex', marginBottom: 14 },
  chatContent: { maxWidth: '70%', padding: 14, borderRadius: 12, boxShadow: '0 0 6px rgba(0,0,0,0.08)', wordBreak: 'break-word' },
  chatUser: { fontWeight: 700, marginBottom: 6, color: '#2563EB' },
  chatMessage: { fontSize: '1rem', lineHeight: 1.5 },
  chatTimestamp: { fontSize: '0.75rem', marginTop: 8, color: '#64748B', textAlign: 'right' },
  inputArea: { display: 'flex', marginTop: 12 },
  inputBox: { flexGrow: 1, padding: 14, fontSize: '1rem', borderRadius: 10, border: '1px solid #94A3B8', outline: 'none' },
  sendBtn: { marginLeft: 14, padding: '14px 28px', background: 'linear-gradient(135deg, #63CDDA 0%, #4EA8DE 100%)', color: '#fff', fontWeight: 700, fontSize: '1rem', borderRadius: 12, border: 'none', cursor: 'pointer', boxShadow: '0 6px 14px rgba(78,168,222,0.6)', transition: 'background-color 0.3s ease' },
};

export default ChatPage;
