import React from 'react';
import MessageBubble from './MessageBubble';

const MessageList = ({ messages, loading }) => {
  return (
    <div className="mb-3" style={{ maxHeight: '400px', overflowY: 'auto' }}>
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
      {loading && (
        <div className="text-muted fst-italic mt-2">Bot is typing...</div>
      )}
    </div>
  );
};

export default MessageList;