import React, { useState } from 'react';
import '../styles/Account.css';

export const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1-234-567-8900',
    address: '123 Paint Street, Color City, CC 12345',
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      address: '123 Main St, City, State 12345',
      isDefault: true,
    },
    {
      id: 2,
      type: 'work',
      address: '456 Work Ave, Business City, BC 67890',
      isDefault: false,
    },
  ]);

  const [isEditing, setIsEditing] = useState(false);

  const handleProfileChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  return (
    <div className="account-page">
      <div className="account-header">
        <h1>My Account</h1>
        <p>Manage your profile and preferences</p>
      </div>

      <div className="account-container">
        {/* Sidebar Navigation */}
        <aside className="account-sidebar">
          <nav className="account-nav">
            <button
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <span className="nav-icon">👤</span>
              Profile
            </button>
            <button
              className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              <span className="nav-icon">📍</span>
              Addresses
            </button>
            <button
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <span className="nav-icon">📦</span>
              Orders
            </button>
            <button
              className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <span className="nav-icon">⚙️</span>
              Preferences
            </button>
            <button
              className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <span className="nav-icon">🔒</span>
              Security
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="account-content">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Profile Information</h2>
                {!isEditing && (
                  <button
                    className="btn btn-secondary btn-small"
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <form className="profile-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary btn-small">
                      Save Changes
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info">
                  <div className="info-item">
                    <label>Name</label>
                    <p>{profile.name}</p>
                  </div>
                  <div className="info-item">
                    <label>Email</label>
                    <p>{profile.email}</p>
                  </div>
                  <div className="info-item">
                    <label>Phone</label>
                    <p>{profile.phone}</p>
                  </div>
                  <div className="info-item">
                    <label>Address</label>
                    <p>{profile.address}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Saved Addresses</h2>
                <button className="btn btn-primary btn-small">
                  + Add New Address
                </button>
              </div>

              <div className="addresses-list">
                {addresses.map((addr) => (
                  <div key={addr.id} className="address-card">
                    <div className="address-header">
                      <h3 className="address-type">{addr.type}</h3>
                      {addr.isDefault && (
                        <span className="default-badge">Default</span>
                      )}
                    </div>
                    <p className="address-text">{addr.address}</p>
                    <div className="address-actions">
                      <button className="link-btn">Edit</button>
                      <button className="link-btn">Delete</button>
                      {!addr.isDefault && (
                        <button className="link-btn">Set as Default</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Preferences</h2>
              </div>

              <div className="preferences-list">
                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Email Notifications</h3>
                    <p>Receive updates about orders and promotions</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Marketing Emails</h3>
                    <p>Receive special offers and product recommendations</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" />
                    <span></span>
                  </label>
                </div>
                <div className="preference-item">
                  <div className="preference-info">
                    <h3>SMS Notifications</h3>
                    <p>Get shipment updates via SMS</p>
                  </div>
                  <label className="toggle">
                    <input type="checkbox" defaultChecked />
                    <span></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Security Settings</h2>
              </div>

              <div className="security-options">
                <div className="security-card">
                  <h3>Change Password</h3>
                  <p>Update your password regularly to keep your account secure</p>
                  <button className="btn btn-secondary btn-small">
                    Change Password
                  </button>
                </div>
                <div className="security-card">
                  <h3>Two-Factor Authentication</h3>
                  <p>Add an extra layer of security to your account</p>
                  <button className="btn btn-secondary btn-small">
                    Enable 2FA
                  </button>
                </div>
                <div className="security-card">
                  <h3>Active Sessions</h3>
                  <p>Manage devices signed into your account</p>
                  <button className="btn btn-secondary btn-small">
                    View Sessions
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
