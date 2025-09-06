import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 234 567 8900',
    location: 'New York, USA'
  });

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="user-info">
            <div className="user-avatar">
              <i className="fas fa-user-circle"></i>
            </div>
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
          </div>
          <nav className="profile-nav">
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="fas fa-user"></i>
              Profile
            </button>
            <button 
              className={`nav-item ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <i className="fas fa-list"></i>
              My Products
            </button>
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <i className="fas fa-cog"></i>
              Settings
            </button>
          </nav>
        </div>
        
        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="tab-content">
              <h2>Profile Information</h2>
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={profileData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={profileData.location}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <button type="submit" className="save-button">Save Changes</button>
              </form>
            </div>
          )}
          
          {activeTab === 'products' && (
            <div className="tab-content">
              <h2>My Products</h2>
              <p>You haven't listed any products yet.</p>
            </div>
          )}
          
          {activeTab === 'settings' && (
            <div className="tab-content">
              <h2>Account Settings</h2>
              <div className="settings-option">
                <h3>Change Password</h3>
                <button className="change-password-btn">Change Password</button>
              </div>
              <div className="settings-option">
                <h3>Notification Preferences</h3>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Email notifications
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" defaultChecked />
                  Push notifications
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;