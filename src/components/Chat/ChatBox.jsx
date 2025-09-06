import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './Chat.css';

const ChatBox = () => {
  const { userId } = useParams();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: 'Hello, is this still available?', time: '10:30 AM' },
    { id: 2, sender: 'me', text: 'Yes, it is available!', time: '10:32 AM' },
    { id: 3, sender: 'other', text: 'Great! Can you do $400?', time: '10:33 AM' },
    { id: 4, sender: 'me', text: 'Sorry, the price is firm at $450.', time: '10:35 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        sender: 'me',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
    }
  };

  return (
    <div className="chat-box-page">
      <div className="chat-box-container">
        <div className="chat-header">
          <h3>Jane Smith</h3>
          <p>2018 Toyota Camry</p>
        </div>
        <div className="messages-container">
          {messages.map(message => (
            <div key={message.id} className={`message ${message.sender}`}>
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">{message.time}</span>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSendMessage} className="message-input-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <button type="submit">
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;