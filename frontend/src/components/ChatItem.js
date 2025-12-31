import React from 'react';

const ChatItem = ({ user, content, timestamp, align, onDelete }) => {
  return (
    <div className={`chat-item ${align}`}>
      <div className="chat-content">
        <span className="chat-user">{user}</span>
        <span className="chat-message">{content}</span>
        <span className="chat-timestamp">{timestamp}</span>
      </div>
      {onDelete && (
        <button 
          className="chat-delete-button" 
          onClick={onDelete}
          aria-label="删除消息"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ChatItem;
