// src/Chatbot.js
import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css'; // We'll create this next

function Chatbot({ username }) {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState('dark');
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // Focus input on component mount
  useEffect(() => {
    inputRef.current?.focus();
    // Add welcome message
    setChatHistory([{
      sender: 'Bot',
      text: `Welcome back, ${username}! I'm your personal assistant. How can I help you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      id: Date.now()
    }]);
  }, [username]);

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Enhanced response logic
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
      return `Hello ${username}! Great to see you again! 👋`;
    }
    
    if (msg.includes('happy') || msg.includes('good') || msg.includes('great')) {
      return "That's wonderful to hear! Your positive energy is contagious! 😊✨";
    }
    
    if (msg.includes('sad') || msg.includes('down') || msg.includes('depressed')) {
      return "I'm here for you. Remember, every storm passes and brighter days are ahead. 🌈💙";
    }
    
    if (msg.includes('angry') || msg.includes('mad') || msg.includes('frustrated')) {
      return "Take a deep breath... Sometimes stepping back helps us see things more clearly. 🧘‍♀️💆‍♂️";
    }
    
    if (msg.includes('help') || msg.includes('support')) {
      return "I'm here to help! You can ask me about your mood, get motivational quotes, or just chat. What do you need? 🤝";
    }
    
    if (msg.includes('quote') || msg.includes('motivation') || msg.includes('inspire')) {
      const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Life is what happens to you while you're busy making other plans. - John Lennon",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
        "It is during our darkest moments that we must focus to see the light. - Aristotle",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill"
      ];
      return quotes[Math.floor(Math.random() * quotes.length)] + " ✨";
    }
    
    if (msg.includes('weather')) {
      return "I don't have access to real-time weather data, but I hope you're having a lovely day! ☀️🌤️";
    }
    
    if (msg.includes('time')) {
      return `It's currently ${new Date().toLocaleTimeString()}. Time flies when you're having great conversations! ⏰`;
    }
    
    if (msg.includes('bye') || msg.includes('goodbye')) {
      return `Goodbye ${username}! Take care and remember - you're amazing! 👋✨`;
    }
    
    // Default responses
    const defaultResponses = [
      "That's interesting! Tell me more about that. 🤔",
      "I see what you mean. How does that make you feel?",
      "Thanks for sharing that with me! What's on your mind next?",
      "Hmm, that's worth thinking about. What do you think?",
      "I appreciate you opening up to me. Anything else you'd like to discuss?",
      "That's a great point! I'm here to listen and support you. 💭"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleMessageSend = () => {
    if (message.trim()) {
      const userMessage = {
        sender: 'User',
        text: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        id: Date.now()
      };
      
      setChatHistory(prev => [...prev, userMessage]);
      const currentMessage = message;
      setMessage('');
      setIsTyping(true);

      // Simulate bot typing delay
      setTimeout(() => {
        const botResponse = {
          sender: 'Bot',
          text: getBotResponse(currentMessage),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          id: Date.now() + 1
        };
        
        setChatHistory(prev => [...prev, botResponse]);
        setIsTyping(false);
      }, Math.random() * 2000 + 1000); // Random delay between 1-3 seconds
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleMessageSend();
    }
  };

  const clearChat = () => {
    setChatHistory([{
      sender: 'Bot',
      text: `Chat cleared! Ready for a fresh start, ${username}? 🆕`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      id: Date.now()
    }]);
  };

  const exportChat = () => {
    const chatText = chatHistory.map(msg => 
      `[${msg.timestamp}] ${msg.sender}: ${msg.text}`
    ).join('\n');
    
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chat-history-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`chatbot-container ${theme}`}>
      <div className="chatbot-header">
        <div className="header-left">
          <div className="bot-avatar">🤖</div>
          <div className="bot-info">
            <h3>Personal Assistant</h3>
            <span className="online-status">● Online</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="icon-btn" onClick={exportChat} title="Export Chat">
            📥
          </button>
          <button className="icon-btn" onClick={clearChat} title="Clear Chat">
            🗑️
          </button>
        </div>
      </div>

      <div className="chat-messages">
        {chatHistory.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender.toLowerCase()}`}>
            <div className="message-avatar">
              {msg.sender === 'User' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              <div className="message-text">{msg.text}</div>
              <div className="message-timestamp">{msg.timestamp}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message bot">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input-container">
        <div className="input-wrapper">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Type your message, ${username}...`}
            className="chat-input"
            maxLength={500}
          />
          <button 
            onClick={handleMessageSend} 
            className="send-button"
            disabled={!message.trim()}
            title="Send message (Enter)"
          >
            ➤
          </button>
        </div>
        <div className="input-actions">
          <span className="character-count">{message.length}/500</span>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;