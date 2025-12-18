// src/plugins/rag-chatbot/client-modules.js
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import '../../css/rag-chatbot.css';

if (ExecutionEnvironment.canUseDOM) {
  // Dynamically import the chatbot component when DOM is available
  import('../../components/RAGChatbot').then((module) => {
    // Create a container for the chatbot
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'rag-chatbot-container';
    document.body.appendChild(chatbotContainer);

    // Render the chatbot using React
    const renderChatbot = () => {
      const React = require('react');
      const ReactDOM = require('react-dom/client');

      const root = ReactDOM.createRoot(chatbotContainer);
      root.render(React.createElement(module.default));
    };

    // Wait for React to be available
    if (window.React && window.ReactDOM) {
      renderChatbot();
    } else {
      // If React isn't available yet, set up a timer to check periodically
      const interval = setInterval(() => {
        if (window.React && window.ReactDOM) {
          clearInterval(interval);
          renderChatbot();
        }
      }, 100);
    }
  });
}