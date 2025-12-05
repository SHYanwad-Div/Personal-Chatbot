// src/PersonalDetails.js
import React, { useState, useEffect } from 'react';

function PersonalDetails({ username }) {
  const [userProfile, setUserProfile] = useState({
    name: '',
    email: '',
    age: '',
    interests: '',
    favoriteColor: '#667eea',
    bio: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Load user profile from localStorage
    const savedProfile = localStorage.getItem(`profile_${username}`);
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
  }, [username]);

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate save delay
    setTimeout(() => {
      localStorage.setItem(`profile_${username}`, JSON.stringify(userProfile));
      setIsEditing(false);
      setIsSaving(false);
    }, 800);
  };

  const handleCancel = () => {
    // Reload profile from storage
    const savedProfile = localStorage.getItem(`profile_${username}`);
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setUserProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!isEditing) {
    return (
      <div style={{
        background: 'var(--bg-secondary)',
        padding: '20px',
        borderRadius: '12px',
        margin: '20px 0',
        border: '1px solid var(--border)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <h3 style={{margin: 0, color: 'var(--text-primary)'}}>
            👤 Personal Details
          </h3>
          <button
            onClick={() => setIsEditing(true)}
            style={{
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            ✏️ Edit
          </button>
        </div>
        
        <div style={{display: 'grid', gap: '12px', fontSize: '14px'}}>
          <div><strong>Username:</strong> {username}</div>
          <div><strong>Name:</strong> {userProfile.name || 'Not set'}</div>
          <div><strong>Email:</strong> {userProfile.email || 'Not set'}</div>
          <div><strong>Age:</strong> {userProfile.age || 'Not set'}</div>
          <div><strong>Interests:</strong> {userProfile.interests || 'Not set'}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <strong>Favorite Color:</strong>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '4px',
              backgroundColor: userProfile.favoriteColor,
              border: '1px solid #ccc'
            }}></div>
            {userProfile.favoriteColor}
          </div>
          <div><strong>Bio:</strong> {userProfile.bio || 'No bio added yet'}</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      background: 'var(--bg-secondary)',
      padding: '20px',
      borderRadius: '12px',
      margin: '20px 0',
      border: '1px solid var(--border)'
    }}>
      <h3 style={{margin: '0 0 16px 0', color: 'var(--text-primary)'}}>
        ✏️ Edit Personal Details
      </h3>
      
      <div style={{display: 'grid', gap: '16px'}}>
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Full Name
          </label>
          <input
            type="text"
            value={userProfile.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="Enter your full name"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Email
          </label>
          <input
            type="email"
            value={userProfile.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="your.email@example.com"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Age
          </label>
          <input
            type="number"
            value={userProfile.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
            placeholder="25"
            min="13"
            max="120"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Interests (comma separated)
          </label>
          <input
            type="text"
            value={userProfile.interests}
            onChange={(e) => handleInputChange('interests', e.target.value)}
            placeholder="Reading, Music, Travel, Technology"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Favorite Color
          </label>
          <input
            type="color"
            value={userProfile.favoriteColor}
            onChange={(e) => handleInputChange('favoriteColor', e.target.value)}
            style={{
              width: '60px',
              height: '40px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          />
        </div>
        
        <div>
          <label style={{display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: '500'}}>
            Bio
          </label>
          <textarea
            value={userProfile.bio}
            onChange={(e) => handleInputChange('bio', e.target.value)}
            placeholder="Tell us a bit about yourself..."
            rows="3"
            style={{
              width: '100%',
              padding: '8px 12px',
              border: '1px solid var(--border)',
              borderRadius: '6px',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              resize: 'vertical'
            }}
          />
        </div>
        
        <div style={{display: 'flex', gap: '12px', justifyContent: 'flex-end'}}>
          <button
            onClick={handleCancel}
            disabled={isSaving}
            style={{
              background: 'var(--bg-tertiary)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border)',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            style={{
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {isSaving ? (
              <>
                <span className="loading" style={{width: '16px', height: '16px'}}></span>
                Saving...
              </>
            ) : (
              <>💾 Save</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PersonalDetails;