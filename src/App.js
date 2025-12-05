// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from "react-router-dom";
import Registration from "./Registration";
import Login from "./Login";
import Chatbot from "./Chatbot";
import PersonalDetails from "./personaldetails";
import "./App.css";

// Navigation component to handle active states
function Navigation({ loggedInUser, handleLogout }) {
  const location = useLocation();
  
  return (
    <nav>
      {!loggedInUser ? (
        <>
          <Link 
            to="/register" 
            className={location.pathname === '/register' ? 'active' : ''}
          >
            📝 Register
          </Link>
          <span style={{color: '#ccc'}}>|</span>
          <Link 
            to="/login"
            className={location.pathname === '/login' ? 'active' : ''}
          >
            🔑 Login
          </Link>
        </>
      ) : (
        <>
          <div style={{color: '#4a5568', fontSize: '14px', fontWeight: '500'}}>
            Welcome, <span style={{color: '#667eea'}}>{loggedInUser}</span>! 👋
          </div>
          <span style={{color: '#ccc'}}>|</span>
          <Link 
            to="/chatbot"
            className={location.pathname === '/chatbot' ? 'active' : ''}
          >
            💬 Chat
          </Link>
          <span style={{color: '#ccc'}}>|</span>
          <Link 
            to="/profile"
            className={location.pathname === '/profile' ? 'active' : ''}
          >
            👤 Profile
          </Link>
          <span style={{color: '#ccc'}}>|</span>
          <button onClick={handleLogout}>
            🚪 Logout
          </button>
        </>
      )}
    </nav>
  );
}

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing user session on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setLoggedInUser(savedUser);
    }
    setIsLoading(false);
  }, []);

  const handleRegister = (username) => {
    setLoggedInUser(username);
    localStorage.setItem('currentUser', username);
  };

  const handleLogin = (username) => {
    setLoggedInUser(username);
    localStorage.setItem('currentUser', username);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    localStorage.removeItem('currentUser');
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '16px',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)'
        }}>
          <div className="loading" style={{
            width: '40px',
            height: '40px',
            margin: '0 auto 20px'
          }}></div>
          <p style={{color: '#4a5568', margin: 0}}>Loading your chatbot...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Router>
        <Navigation loggedInUser={loggedInUser} handleLogout={handleLogout} />
        
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/register" 
            element={
              !loggedInUser ? (
                <Registration onRegister={handleRegister} />
              ) : (
                <Navigate to="/chatbot" replace />
              )
            } 
          />
          
          <Route 
            path="/login" 
            element={
              !loggedInUser ? (
                <Login onLogin={handleLogin} />
              ) : (
                <Navigate to="/chatbot" replace />
              )
            } 
          />
          
          {/* Protected Routes */}
          <Route
            path="/chatbot"
            element={
              loggedInUser ? (
                <Chatbot username={loggedInUser} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          
          <Route
            path="/profile"
            element={
              loggedInUser ? (
                <div style={{maxWidth: '600px', margin: '0 auto', padding: '20px'}}>
                  <PersonalDetails username={loggedInUser} />
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          
          {/* Default Route */}
          <Route 
            path="/" 
            element={
              loggedInUser ? (
                <Navigate to="/chatbot" replace />
              ) : (
                <div className="page-container">
                  <div className="welcome-message fade-in">
                    <h2>🤖 Welcome to Your Personal Chatbot</h2>
                    <p>
                      Your intelligent conversation partner is ready to chat!
                      Sign up or log in to get started.
                    </p>
                    <div style={{marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'center'}}>
                      <Link 
                        to="/register"
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          textDecoration: 'none',
                          padding: '10px 20px',
                          borderRadius: '8px',
                          fontWeight: '500',
                          fontSize: '14px'
                        }}
                      >
                        Get Started
                      </Link>
                      <Link 
                        to="/login"
                        style={{
                          background: 'transparent',
                          color: '#667eea',
                          textDecoration: 'none',
                          padding: '10px 20px',
                          borderRadius: '8px',
                          border: '1px solid #667eea',
                          fontWeight: '500',
                          fontSize: '14px'
                        }}
                      >
                        Sign In
                      </Link>
                    </div>
                  </div>
                </div>
              )
            } 
          />
          
          {/* 404 Route */}
          <Route 
            path="*" 
            element={
              <div className="page-container">
                <div className="welcome-message">
                  <h2>🤔 Page Not Found</h2>
                  <p>The page you're looking for doesn't exist.</p>
                  <Link 
                    to="/"
                    style={{
                      color: '#667eea',
                      textDecoration: 'none',
                      fontWeight: '500'
                    }}
                  >
                    ← Go Home
                  </Link>
                </div>
              </div>
            } 
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;