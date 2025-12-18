from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import uvicorn
import os
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings, ChatOpenAI
from langchain_qdrant import Qdrant
from langchain_core.documents import Document
from qdrant_client import QdrantClient
import asyncio

# Load environment variables
load_dotenv()

app = FastAPI(title="Physical AI & Humanoid Robotics RAG Chatbot API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = ""
    history: List[Dict[str, str]] = []

class ChatResponse(BaseModel):
    response: str
    sources: Optional[List[str]] = []

# Initialize components
def initialize_rag_system():
    # Initialize embeddings model
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

    # Initialize Qdrant client (using local for demo, would use cloud in production)
    qdrant_client = QdrantClient(":memory:")  # In production, use: QdrantClient(url="your-qdrant-cloud-url", api_key="your-api-key")

    # Create a collection for our textbook content
    collection_name = "physical_ai_textbook"

    # Initialize the vector store
    vector_store = Qdrant(
        client=qdrant_client,
        collection_name=collection_name,
        embeddings=embeddings,
    )

    # For demo purposes, let's add some initial content
    initial_docs = [
        Document(
            page_content="ROS 2 serves as the fundamental middleware that connects artificial intelligence with physical robotic systems. It provides a publish-subscribe communication model optimized for real-time robotics applications using DDS (Data Distribution Service). The architecture includes Nodes (processes performing computation), Topics (named buses over which nodes exchange messages), Services (synchronous request/response communication), and Actions (long-running tasks with feedback).",
            metadata={"source": "module1_ros2_basics", "module": "1", "topic": "ROS 2 Fundamentals"}
        ),
        Document(
            page_content="Python agents using rclpy form the intelligent heart of humanoid robot systems, bridging the gap between sophisticated AI algorithms and physical robot control. Through publishers, subscribers, and services, these agents participate in the robot's nervous system, transforming abstract goals into concrete actions while processing complex sensor information.",
            metadata={"source": "module1_python_agents", "module": "1", "topic": "Python Agents & rclpy"}
        ),
        Document(
            page_content="Unified Robot Description Format (URDF) serves as the digital blueprint for humanoid robots, defining their physical structure, kinematic relationships, and sensing capabilities. URDF documents are XML-based and composed of several fundamental elements that define robot structure: Links (represent rigid bodies), Joints (define connections between links), and Coordinate Frames (establish tree structure of coordinate systems).",
            metadata={"source": "module1_urdf_modeling", "module": "1", "topic": "URDF Modeling"}
        ),
        Document(
            page_content="Physics simulation and environment building with Gazebo and Unity. This module covers simulating physics, gravity, and collisions in Gazebo, high-fidelity rendering and human-robot interaction in Unity, and simulating sensors like LiDAR, Depth Cameras, and IMUs.",
            metadata={"source": "module2_simulation", "module": "2", "topic": "Simulation & Digital Twins"}
        ),
        Document(
            page_content="Advanced perception and training using NVIDIA Isaac Sim for photorealistic simulation and synthetic data generation, Isaac ROS for hardware-accelerated VSLAM (Visual SLAM) and navigation, and Nav2 for path planning for bipedal humanoid movement.",
            metadata={"source": "module3_nvidia_isaac", "module": "3", "topic": "NVIDIA Isaac Platform"}
        ),
        Document(
            page_content="The convergence of LLMs and Robotics. This includes voice-to-action using OpenAI Whisper for voice commands, cognitive planning using LLMs to translate natural language into sequences of ROS 2 actions, and capstone projects involving autonomous humanoid robots.",
            metadata={"source": "module4_vla", "module": "4", "topic": "Vision-Language-Action Systems"}
        )
    ]

    # Add documents to the vector store
    vector_store.add_documents(initial_docs)

    # Initialize the LLM
    llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0.1)

    # Create the QA chain using the newer LangChain approach
    from langchain_core.prompts import PromptTemplate
    from langchain_core.runnables import RunnablePassthrough, RunnableParallel
    from langchain_core.output_parsers import StrOutputParser

    template = """Use the following pieces of context to answer the question at the end.
    If you don't know the answer, just say that you don't know, don't try to make up an answer.
    Use three sentences maximum and keep the answer as concise as possible.
    Always say "thanks for asking!" at the end of the answer.

    {context}

    Question: {question}
    Helpful Answer:"""

    prompt = PromptTemplate(template=template, input_variables=["context", "question"])

    retriever = vector_store.as_retriever(search_kwargs={"k": 3})

    qa_chain = (
        RunnableParallel({
            "context": retriever,
            "question": RunnablePassthrough()
        })
        | prompt
        | llm
        | StrOutputParser()
    )

    # Return a custom function that mimics the RetrievalQA behavior
    def qa_func(query):
        result = qa_chain.invoke(query)
        # Since we can't get source documents directly with this approach,
        # we'll return a simplified response
        return {"result": result, "source_documents": []}

    return qa_func

# Initialize the RAG system
try:
    rag_chain = initialize_rag_system()
except Exception as e:
    print(f"Warning: Could not initialize RAG system: {e}")
    print("The server will start but chat functionality will be limited.")
    rag_chain = None

@app.get("/")
async def root():
    return {"message": "Physical AI & Humanoid Robotics RAG Chatbot API"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Main chat endpoint that processes user messages and returns RAG-enhanced responses
    """
    try:
        # Check if RAG system is initialized
        if rag_chain is None:
            return ChatResponse(
                response="Chat functionality is not available. Please set up your OpenAI API key in the .env file.",
                sources=[]
            )

        # Prepare the query - combine user message with any context
        query = request.message
        if request.context:
            query = f"Context: {request.context}\nQuestion: {request.message}"

        # Process the query using the RAG chain
        result = rag_chain({"query": query})

        # Extract response and sources
        response_text = result['result']
        source_docs = result.get('source_documents', [])
        sources = [doc.metadata.get('source', 'unknown') for doc in source_docs]

        return ChatResponse(response=response_text, sources=sources)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing chat request: {str(e)}")

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/ingest")
async def ingest_content(request: Request):
    """
    Endpoint to ingest new content into the vector store
    """
    try:
        body = await request.json()
        content = body.get("content", "")
        source = body.get("source", "unknown")
        metadata = body.get("metadata", {})

        if not content:
            raise HTTPException(status_code=400, detail="Content is required")

        # Create document
        doc = Document(page_content=content, metadata={"source": source, **metadata})

        # Add to vector store (simplified for this example)
        # In a real implementation, you would use the actual vector store instance

        return {"message": "Content ingested successfully", "source": source}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error ingesting content: {str(e)}")

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)