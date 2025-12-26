# Testing Setup for Physical AI & Humanoid Robotics Book

This document outlines how to test the application to ensure both frontend and backend work together.

## Prerequisites

1. Node.js >= 20.0
2. Python 3.8+
3. Git

## Local Testing Instructions

### 1. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
```

### 2. Frontend Setup

```bash
cd ../textbook
npm install
```

### 3. Environment Variables

Create a `.env` file in the backend directory with the following:

```bash
OPENAI_API_KEY=your_openai_api_key_here
QDRANT_URL=your_qdrant_url_here  # Optional - for production
QDRANT_API_KEY=your_qdrant_api_key_here  # Optional - for production
```

Note: If you don't have these, the application will still start but with limited functionality.

### 4. Running the Application

#### For local development:

1. Start the backend:
```bash
cd backend
uvicorn main:app --reload
```

2. In a separate terminal, start the frontend:
```bash
cd textbook
npm start
```

### 5. Testing the Integration

1. Open your browser to `http://localhost:3000`
2. You should see the textbook interface
3. Look for the AI Assistant button in the bottom-right corner
4. Click on it to open the chatbot
5. Try asking a question related to the textbook content, such as:
   - "What is ROS 2?"
   - "Explain URDF in robotics"
   - "What is the NVIDIA Isaac platform?"

## Vercel Deployment

To deploy to Vercel:

1. Install Vercel CLI: `npm install -g vercel`
2. Run `vercel` in the project root directory
3. The application will be deployed with both frontend and backend

## Expected Behavior

- The frontend should load properly and display the textbook content
- The RAG chatbot should appear in the bottom-right corner
- When you ask questions, the chatbot should connect to the backend API
- In a proper deployment with API keys, the backend should return relevant answers based on the textbook content

## Troubleshooting

### Common Issues

1. **Backend API not responding**:
   - Check that the backend is running on port 8000 (or configured port)
   - Verify environment variables are properly set

2. **CORS errors**:
   - The backend has CORS enabled for all origins, but check your browser's console for issues

3. **No responses from chatbot**:
   - Ensure OPENAI_API_KEY is properly set in the environment
   - Check the backend logs for any errors