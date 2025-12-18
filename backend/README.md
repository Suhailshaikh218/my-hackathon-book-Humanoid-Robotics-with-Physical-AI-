# Physical AI & Humanoid Robotics RAG Chatbot Backend

This backend API provides a Retrieval-Augmented Generation (RAG) chatbot that can answer questions about the Physical AI & Humanoid Robotics textbook content.

## Features

- RAG system using Qdrant vector database for content retrieval
- Integration with OpenAI for natural language processing
- FastAPI-based REST API
- CORS-enabled for frontend integration

## Architecture

- **FastAPI**: Web framework for the API
- **LangChain**: Framework for RAG pipeline
- **Qdrant**: Vector database for document storage and retrieval
- **OpenAI**: LLM for generating responses based on retrieved context

## Setup Instructions

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. Run the server:
```bash
uvicorn main:app --reload
```

## API Endpoints

- `GET /` - Health check
- `POST /api/chat` - Chat endpoint for RAG responses
- `GET /api/health` - Health check
- `POST /api/ingest` - Content ingestion endpoint

## Cloud Services

In production, this system would connect to:
- OpenAI API for embeddings and language models
- Qdrant Cloud for vector storage
- Neon Serverless Postgres for metadata storage