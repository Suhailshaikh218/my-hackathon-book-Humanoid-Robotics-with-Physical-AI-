import React, { useState } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

interface BackgroundFormData {
  softwareBackground: string;
  hardwareBackground: string;
  experienceLevel: string;
}

const BackgroundRegistrationForm = () => {
  const [formData, setFormData] = useState<BackgroundFormData>({
    softwareBackground: '',
    hardwareBackground: '',
    experienceLevel: 'intermediate'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would save the data to the user profile
    console.log('Background data submitted:', formData);
    setIsSubmitted(true);
    
    // Save to localStorage as a placeholder for the actual auth integration
    localStorage.setItem('userBackground', JSON.stringify(formData));
  };

  if (isSubmitted) {
    return (
      <div className="background-form-container">
        <h3>Thank you for sharing your background!</h3>
        <p>Your profile has been updated with your software and hardware experience.</p>
      </div>
    );
  }

  return (
    <div className="background-form-container">
      <h3>Tell Us About Your Background</h3>
      <p>Help us personalize your learning experience in Physical AI & Humanoid Robotics</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="softwareBackground">
            <strong>Software Background:</strong>
          </label>
          <select
            id="softwareBackground"
            name="softwareBackground"
            value={formData.softwareBackground}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">Select your software background</option>
            <option value="none">No programming experience</option>
            <option value="basic">Basic programming (Python, C++)</option>
            <option value="intermediate">Intermediate (ROS, algorithms)</option>
            <option value="advanced">Advanced (Robotics frameworks, ML)</option>
            <option value="expert">Expert (AI/Robotics professional)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="hardwareBackground">
            <strong>Hardware Background:</strong>
          </label>
          <select
            id="hardwareBackground"
            name="hardwareBackground"
            value={formData.hardwareBackground}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="">Select your hardware background</option>
            <option value="none">No hardware experience</option>
            <option value="basic">Basic electronics knowledge</option>
            <option value="intermediate">Robotics kits (Arduino, Raspberry Pi)</option>
            <option value="advanced">Custom robot building</option>
            <option value="expert">Hardware engineering professional</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="experienceLevel">
            <strong>Overall Experience Level:</strong>
          </label>
          <select
            id="experienceLevel"
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            className="form-control"
            required
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <button type="submit" className="button button--primary">
          Submit Background Information
        </button>
      </form>
    </div>
  );
};

// Wrapper to ensure this only runs in the browser
const BackgroundRegistration = () => {
  return (
    <BrowserOnly>
      {() => <BackgroundRegistrationForm />}
    </BrowserOnly>
  );
};

export default BackgroundRegistration;