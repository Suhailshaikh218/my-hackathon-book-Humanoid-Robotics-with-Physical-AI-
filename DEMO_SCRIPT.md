# Physical AI & Humanoid Robotics Textbook - Setup & Demo Script

## Prerequisites
- Node.js >= 20.0
- Python 3.8+
- Git

## Setup Instructions

### 1. Frontend (Textbook)
```bash
# Navigate to the textbook directory
cd textbook

# Install dependencies
npm install

# Start the development server
npm start
```

The textbook will be available at http://localhost:3000

### 2. Backend (RAG Chatbot & Authentication)
```bash
# Open a new terminal and navigate to the backend directory
cd backend

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env .env.local
# Edit .env.local with your API keys:
# OPENAI_API_KEY=your_openai_api_key_here
# QDRANT_API_KEY=your_qdrant_api_key_here
# QDRANT_URL=your_qdrant_cloud_url_here
# DATABASE_URL=your_neon_db_url_here
# AUTH_SECRET=your_auth_secret_here

# Run the backend server
uvicorn main:app --reload
```

The backend API will be available at http://localhost:8000

## Demo Features

### 1. Textbook Content (Module 1: The Robotic Nervous System)
- Navigate to the textbook to explore the 3 completed chapters:
  - ROS 2 Fundamentals – The Robotic Nervous System
  - Python Agents & Robot Control using rclpy
  - Modeling Humanoids with URDF

### 2. RAG Chatbot
- Look for the floating chatbot icon (🤖) in the bottom-right corner
- Click it to open the AI assistant
- Ask questions about ROS 2, Python agents, or URDF
- The chatbot will retrieve relevant information and provide contextual answers

### 3. User Registration & Background Questions
- On the "Features Demo" page, you'll see a registration form
- The form asks about your software background, hardware background, and experience level
- After submitting, your profile is stored and used for personalization

### 4. Content Personalization
- On any page, look for content that adapts to your profile
- The Personalization component shows different content based on your experience level
- You can toggle between personalized and standard content

### 5. Urdu Translation
- On the demo page, look for the translation component
- Toggle between English and Urdu content
- The text direction changes appropriately for Urdu

## File Structure Reference

### Frontend Components
- `src/components/RAGChatbot.tsx` - AI chatbot interface
- `src/components/BackgroundRegistration.tsx` - User registration with background questions
- `src/components/ContentPersonalizer.tsx` - Personalized content rendering
- `src/components/ContentTranslator.tsx` - English/Urdu translation
- `src/plugins/rag-chatbot/` - Docusaurus plugin for chatbot integration

### Backend API
- `backend/main.py` - FastAPI application with RAG implementation
- `backend/requirements.txt` - Python dependencies
- `src/auth.ts` - Better-Auth configuration

### Documentation
- `docs/features-demo.md` - Demo page showing all features
- `specs/001-ros2-robot-nervous-system/` - Spec-Kit Plus specifications
- All textbook content in `docs/module-1-robotic-nervous-system/`

## Testing the Implementation

### 1. Verify Frontend Build
```bash
cd textbook
npm run build
```
This should complete without errors.

### 2. Test Features
- Open the site in a browser
- Verify the chatbot appears and functions
- Check that personalized content adapts based on user profile
- Verify translation functionality
- Ensure all textbook content renders correctly

### 3. Backend API Test
```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is ROS 2?", "context": "Textbook content", "history": []}'
```

## Production Deployment

### Frontend (GitHub Pages)
1. The Docusaurus site is configured for GitHub Pages
2. Push changes to the main branch
3. GitHub Actions will automatically build and deploy

### Backend (Cloud Deployment)
Deploy the FastAPI application to:
- AWS Elastic Beanstalk
- Google Cloud Run
- Azure App Service
- Vercel
- Or any other Python-compatible cloud platform

## Troubleshooting

### Common Issues

1. **Chatbot not appearing**: Make sure the plugin is loaded correctly in `docusaurus.config.ts`
2. **Build errors**: Check that all dependencies are installed and paths are correct
3. **API connection issues**: Verify backend is running and CORS is configured properly

### Development Tips

1. When developing, run both frontend (`npm start`) and backend (`uvicorn main:app --reload`) simultaneously
2. Use the features-demo page to test all functionality together
3. Check browser console and backend logs for errors

## Next Steps

1. Complete Modules 2-4 of the textbook following the same pattern
2. Enhance the RAG system with more content from additional modules
3. Implement Claude Code Subagents for automated content generation
4. Add interactive coding exercises
5. Integrate with robotics simulation environments

---
This script provides a complete walkthrough of the implemented features and how to test them.