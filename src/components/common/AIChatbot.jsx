import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your LIONIX LLP AI assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { text: input, isBot: false }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setIsTyping(false);
      setMessages([...newMessages, { text: "I can help you with that. Our enterprise solutions cover HR, Payroll, and Inventory management.", isBot: true }]);
    }, 1500);
  };

  const handlePrompt = (text) => {
    setInput(text);
  };

  return (
    <>
      <button 
        className="btn btn-primary rounded-circle shadow-lg position-fixed d-flex align-items-center justify-content-center"
        style={{ bottom: '30px', right: '30px', width: '60px', height: '60px', zIndex: 1050 }}
        onClick={toggleChat}
      >
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-robot'} fs-3`}></i>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="glass-card position-fixed d-flex flex-column"
            style={{ bottom: '100px', right: '30px', width: '350px', height: '500px', zIndex: 1050 }}
          >
            {/* Header */}
            <div className="p-3 border-bottom border-secondary bg-gradient-primary rounded-top d-flex align-items-center">
              <i className="bi bi-robot fs-4 text-white me-2"></i>
              <h5 className="m-0 text-white fw-bold">LIONIX LLP AI</h5>
            </div>

            {/* Chat Body */}
            <div className="flex-grow-1 p-3 overflow-auto d-flex flex-column gap-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`d-flex ${msg.isBot ? 'justify-content-start' : 'justify-content-end'}`}>
                  <div className={`p-2 rounded shadow-sm ${msg.isBot ? 'bg-secondary text-white' : 'bg-primary text-white'}`} style={{ maxWidth: '80%', fontSize: '0.9rem' }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="d-flex justify-content-start">
                  <div className="p-2 rounded bg-secondary text-white d-flex align-items-center gap-1" style={{ width: '50px' }}>
                    <span className="spinner-grow spinner-grow-sm" role="status" style={{width: '0.4rem', height: '0.4rem'}}></span>
                    <span className="spinner-grow spinner-grow-sm" role="status" style={{width: '0.4rem', height: '0.4rem', animationDelay: '0.2s'}}></span>
                    <span className="spinner-grow spinner-grow-sm" role="status" style={{width: '0.4rem', height: '0.4rem', animationDelay: '0.4s'}}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Prompts */}
            <div className="px-3 pb-2 d-flex gap-2 overflow-auto" style={{ whiteSpace: 'nowrap', scrollbarWidth: 'none' }}>
              {["Pricing", "Book Demo", "Support"].map((prompt, i) => (
                <button key={i} onClick={() => handlePrompt(prompt)} className="btn btn-sm btn-outline-secondary rounded-pill" style={{ fontSize: '0.8rem' }}>
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-top border-secondary">
              <form onSubmit={handleSend} className="input-group">
                <input 
                  type="text" 
                  className="form-control border-secondary bg-transparent" 
                  placeholder="Ask anything..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
                  <i className="bi bi-send"></i>
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
