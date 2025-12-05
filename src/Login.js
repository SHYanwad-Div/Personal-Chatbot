// src/Login.js
import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading delay for better UX
    setTimeout(() => {
      // Get user data from localStorage
      const user = JSON.parse(localStorage.getItem('user'));

      if (user && user.username === username && user.password === password) {
        onLogin(username);
        setError('');
      } else {
        setError('Invalid username or password. Please try again.');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="page-container">
      <form onSubmit={handleLogin} className="auth-form fade-in">
        <h2>Welcome Back</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <div className="form-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="loading"></span>
              Signing in...
            </>
          ) : (
            'Sign In'
          )}
        </button>
        
        <div className="text-center mt-4">
          <p style={{color: '#666', fontSize: '14px'}}>
            Don't have an account? <a href="/register" style={{color: '#667eea', textDecoration: 'none'}}>Sign up</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;