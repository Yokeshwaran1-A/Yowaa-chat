import React, { useState } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { sendMessageToGemini } from '../services/geminiService';

const ChatContainer = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", sender: "bot" }
  ]);
  const [loading, setLoading] = useState(false);

  const handleNewChat = () => {
    setMessages([{ text: "Hello! How can I help you today?", sender: "bot" }]);
  };

  const handleSendMessage = async (userMessage) => {
    // Add user message
    setMessages(prev => [...prev, { text: userMessage, sender: "user" }]);
    setLoading(true);

    try {
      const botReply = await sendMessageToGemini(userMessage);
      setMessages(prev => [...prev, { text: botReply, sender: "bot" }]);
    } catch (error) {
      setMessages(prev => [...prev, { text: "Sorry, something went wrong. Please try again.", sender: "bot" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow chat-container">
      <div className="chat-header">
        <h1 className="app-name">Yowaa Chatbot</h1>
        <button className="btn btn-primary new-chat-btn" onClick={handleNewChat}>
          <span className="new-chat-icon">+</span> New Chat
        </button>
      </div>
      <div className="card-body">
        <MessageList messages={messages} loading={loading} />
        <MessageInput onSendMessage={handleSendMessage} disabled={loading} />
      </div>
    </div>
  );
};

export default ChatContainer;