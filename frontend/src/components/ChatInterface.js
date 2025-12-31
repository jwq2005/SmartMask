import React, { useState } from 'react';
import ChatItem from './ChatItem';
import './ChatInterface.css';

const ChatInterface = ({ userId, pageId, maskId }) => {
  const [messages, setMessages] = useState([
    { user: '张三', content: '你好！', align: 'left', timestamp: new Date().toLocaleTimeString() },
  ]);

  const [inputValue, setInputValue] = useState('');

  const sendMessageToServer = async (content) => {
    try {
      const response = await fetch('http://localhost:8003/conversation/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          content,
          userId,
          pageId,
          maskId
        }),
      });

      if (!response.ok) {
        throw new Error('发送失败');
      }

      const data = await response.json();
      return data?.data?.reply || '未获取到回复';
    } catch (error) {
      console.error('发送消息失败:', error);
      return '发送失败';
    }
  };

  const handleSendMessage = async () => {
    if (inputValue.trim() === '') return;

    const userMessage = {
      user: '😃',
      content: inputValue.trim(),
      align: 'right',
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    const replyContent = await sendMessageToServer(userMessage.content);

    const gptMessage = {
      user: 'ChatGPT',
      content: replyContent,
      align: 'left',
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, gptMessage]);
  };

  const handleDeleteMessage = (index) => {
    setMessages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="chat-container">
      <div className="chat-window">
        {messages.map((message, index) => (
          <ChatItem
            key={index}
            user={message.user}
            content={message.content}
            timestamp={message.timestamp}
            align={message.align}
            onDelete={() => handleDeleteMessage(index)}
          />
        ))}
      </div>
      <div className="chat-input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入消息..."
          className="chat-input"
          onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
        />
        <button onClick={handleSendMessage} className="chat-send-button">
          发送
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
