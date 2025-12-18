import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

interface PersonalizationProps {
  content: {
    beginner: string;
    intermediate: string;
    advanced: string;
  };
  defaultContent: string;
}

const ContentPersonalizer = ({ content, defaultContent }: PersonalizationProps) => {
  const [userLevel, setUserLevel] = useState<string | null>(null);
  const [showPersonalized, setShowPersonalized] = useState(false);
  const [currentContent, setCurrentContent] = useState(defaultContent);

  // Get user's experience level from localStorage (would come from auth in real implementation)
  useEffect(() => {
    const storedBackground = localStorage.getItem('userBackground');
    if (storedBackground) {
      try {
        const backgroundData = JSON.parse(storedBackground);
        setUserLevel(backgroundData.experienceLevel || 'intermediate');
      } catch (e) {
        console.error('Error parsing user background data', e);
      }
    }
  }, []);

  const togglePersonalization = () => {
    if (showPersonalized) {
      // Show default content
      setCurrentContent(defaultContent);
      setShowPersonalized(false);
    } else {
      // Show personalized content based on user level
      if (userLevel && content[userLevel as keyof typeof content]) {
        setCurrentContent(content[userLevel as keyof typeof content]);
      } else {
        setCurrentContent(content.intermediate); // Default to intermediate if no level is set
      }
      setShowPersonalized(true);
    }
  };

  return (
    <div className="content-personalizer">
      <div className="personalization-controls">
        <button 
          onClick={togglePersonalization}
          className={`button ${showPersonalized ? 'button--secondary' : 'button--primary'}`}
        >
          {showPersonalized ? 'Show Standard Content' : 'Personalize Content'}
        </button>
        {userLevel && (
          <span className="user-level-indicator">
            Based on your profile: {userLevel.charAt(0).toUpperCase() + userLevel.slice(1)}
          </span>
        )}
      </div>
      <div className="personalized-content">
        {currentContent}
      </div>
    </div>
  );
};

// Wrapper to ensure this only runs in the browser
const PersonalizedContent = (props: PersonalizationProps) => {
  return (
    <BrowserOnly>
      {() => <ContentPersonalizer {...props} />}
    </BrowserOnly>
  );
};

export default PersonalizedContent;