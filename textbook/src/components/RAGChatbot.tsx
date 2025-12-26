import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

// This component will be the chatbot UI that appears on pages
const RAGChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'assistant', content: 'Hello! I\'m your Physical AI & Humanoid Robotics assistant. Ask me anything about the textbook content!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Get current page content for context
  const getCurrentPageContent = () => {
    // In a real implementation, this would extract the current page content
    // For now, we'll use a placeholder
    return document.querySelector('article')?.textContent || "This is the current page content that would be used for RAG context.";
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Try to call the backend API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          context: getCurrentPageContent(),
          history: messages
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error in chat:', error);
      // Provide a helpful message to the user
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `I'm having trouble connecting to the AI backend. This could be because: 1) The backend is still starting up, 2) Environment variables aren't set, or 3) You're in a local development environment without the full backend running. For now, I can't provide textbook-specific answers, but you can check the relevant chapters in the textbook.`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <BrowserOnly>
      {() => (
        <div className={`rag-chatbot ${isOpen ? 'open' : 'closed'}`}>
          <div className="chatbot-button" onClick={() => setIsOpen(!isOpen)}>
            <span>🤖</span>
            {isOpen ? 'Close' : 'AI Assistant'}
          </div>

          {isOpen && (
            <div className="chatbot-window">
              <div className="chatbot-header">
                <h4>Physical AI Assistant</h4>
              </div>
              <div className="chatbot-messages">
                {messages.map((msg, index) => (
                  <div key={index} className={`message ${msg.role}`}>
                    <div className="message-content">{msg.content}</div>
                  </div>
                ))}
                {isLoading && (
                  <div className="message assistant">
                    <div className="message-content">Thinking...</div>
                  </div>
                )}
              </div>
              <div className="chatbot-input">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about Physical AI & Robotics..."
                  disabled={isLoading}
                />
                <button onClick={sendMessage} disabled={isLoading}>
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </BrowserOnly>
  );
};

export default RAGChatbot;