// src/Registration.js
import React, { useState } from 'react';

function Registration({ onRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (username.length < 3) {
      setError('Username must be at least 3 characters long');
      return false;
    }
    
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    // Check if username already exists
    const existingUser = localStorage.getItem('user');
    if (existingUser) {
      const user = JSON.parse(existingUser);
      if (user.username === username) {
        setError('Username already exists. Please choose a different one.');
        return false;
      }
    }
    
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);

    // Simulate loading delay for better UX
    setTimeout(() => {
      // Save the user data in localStorage
      localStorage.setItem('user', JSON.stringify({ username, password }));
      
      setSuccess('Account created successfully! Redirecting to chat...');
      
      // Redirect to chat after showing success message
      setTimeout(() => {
        onRegister(username);
      }, 1500);
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="page-container">
      <form onSubmit={handleRegister} className="auth-form fade-in">
        <h2>Create Account</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="form-group">
          <input
            type="text"
            placeholder="Username (min 3 characters)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={isLoading}
            minLength="3"
          />
        </div>
        
        <div className="form-group">
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            minLength="6"
          />
        </div>
        
        <div className="form-group">
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <button type="submit" className="submit-btn" disabled={isLoading || success}>
          {isLoading ? (
            <>
              <span className="loading"></span>
              Creating Account...
            </>
          ) : success ? (
            'Account Created! 🎉'
          ) : (
            'Create Account'
          )}
        </button>
        
        <div className="text-center mt-4">
          <p style={{color: '#666', fontSize: '14px'}}>
            Already have an account? <a href="/login" style={{color: '#667eea', textDecoration: 'none'}}>Sign in</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Registration;