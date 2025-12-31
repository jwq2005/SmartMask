import React, { useEffect, useState } from 'react';
import ConversationItem from './ConversationItem';

function ConversationList() {
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    fetch('/conversations', {
      credentials: 'include', 
    })
      .then(response => {
        if (!response.ok) throw new Error('网络错误，无法获取会话列表');
        return response.json();
      })
      .then(data => setConversations(data))
      .catch(error => console.error('Error fetching conversations:', error));
  }, []);

  const messages = [
    { user: 'Alice', content: 'Hi there!', timestamp: '10:00 AM', align: 'left' },
    { user: 'Bob', content: 'Hello!', timestamp: '10:01 AM', align: 'right' },
    { user: 'Alice', content: 'How are you?', timestamp: '10:02 AM', align: 'left' },
    { user: 'Bob', content: 'I am fine, thanks!', timestamp: '10:03 AM', align: 'right' },
  ];

  return (
    <div className="conversation-list">
      {messages.map((message, index) => (
        <ConversationItem
          key={index}
          user={message.user}
          content={message.content}
          timestamp={message.timestamp}
          align={message.align}
        />
      ))}

      <div>
        <h1>Conversations from API</h1>
        <ul>
          {conversations.map(conversation => (
            <li key={conversation.id}>{conversation.convContent}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ConversationList;
