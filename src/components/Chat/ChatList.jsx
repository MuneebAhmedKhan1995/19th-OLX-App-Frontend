import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Chat.css';

const ChatList = () => {
  const [chats, setChats] = useState([
    {
      id: 1,
      userId: 2,
      userName: 'Jane Smith',
      lastMessage: 'Is this still available?',
      time: '2 hours ago',
      unread: 2,
      product: {
        id: 2,
        title: '2018 Toyota Camry',
        image: 'https://via.placeholder.com/50'
      }
    },
    {
      id: 2,
      userId: 3,
      userName: 'Mike Johnson',
      lastMessage: 'Can you do $400?',
      time: '1 day ago',
      unread: 0,
      product: {
        id: 3,
        title: 'Leather Sofa',
        image: 'https://via.placeholder.com/50'
      }
    }
  ]);

  return (
    <div className="chat-list-page">
      <div className="chat-list-container">
        <h2>Your Chats</h2>
        <div className="chat-list">
          {chats.map(chat => (
            <Link to={`/chat/${chat.userId}`} key={chat.id} className="chat-item">
              <div className="chat-product-image">
                <img src={chat.product.image} alt={chat.product.title} />
              </div>
              <div className="chat-details">
                <div className="chat-header">
                  <h3>{chat.userName}</h3>
                  <span className="chat-time">{chat.time}</span>
                </div>
                <p className="chat-preview">{chat.lastMessage}</p>
                <p className="chat-product">{chat.product.title}</p>
              </div>
              {chat.unread > 0 && (
                <div className="unread-badge">{chat.unread}</div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatList;