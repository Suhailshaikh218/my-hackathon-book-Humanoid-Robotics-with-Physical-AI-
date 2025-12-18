import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

interface TranslationProps {
  originalContent: string;
  urduContent: string;
}

const ContentTranslator = ({ originalContent, urduContent }: TranslationProps) => {
  const [isUrdu, setIsUrdu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleLanguage = async () => {
    setIsLoading(true);
    
    // Simulate API call delay for translation
    await new Promise(resolve => setTimeout(resolve, 300));
    
    setIsUrdu(!isUrdu);
    setIsLoading(false);
  };

  return (
    <div className="content-translator">
      <div className="translation-controls">
        <button 
          onClick={toggleLanguage}
          disabled={isLoading}
          className={`button ${isUrdu ? 'button--secondary' : 'button--primary'}`}
        >
          {isLoading ? 'Translating...' : isUrdu ? 'Show English' : 'Show Urdu'}
        </button>
        <span className="language-indicator">
          {isUrdu ? ' Urdu (اردو)' : ' English'}
        </span>
      </div>
      <div className="translated-content">
        {isUrdu ? (
          <div dir="rtl" style={{ textAlign: 'right' }}>
            {urduContent}
          </div>
        ) : (
          <div>
            {originalContent}
          </div>
        )}
      </div>
    </div>
  );
};

// Wrapper to ensure this only runs in the browser
const ContentTranslation = (props: TranslationProps) => {
  return (
    <BrowserOnly>
      {() => <ContentTranslator {...props} />}
    </BrowserOnly>
  );
};

export default ContentTranslation;