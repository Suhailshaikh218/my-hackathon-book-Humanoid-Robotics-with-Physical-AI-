# Simple API for Vercel deployment
import json
from typing import List, Optional
from pydantic import BaseModel

# Simple dictionary to store conversation state (in-memory for this example)
conversation_state = {}

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = ""
    history: List[dict] = []

class ChatResponse(BaseModel):
    response: str
    sources: Optional[List[str]] = []

def handle_request(event, context):
    """Vercel-compatible handler for serverless functions"""
    
    # Extract the path and method from the event
    path = event.get("path", "")
    method = event.get("httpMethod", "GET")
    
    headers = {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
    }
    
    # Handle preflight requests
    if method == "OPTIONS":
        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps({"message": "OK"})
        }
    
    # Route to appropriate handler
    if path == "/" or path == "":
        response = {"message": "Physical AI & Humanoid Robotics Simple Chat API"}
        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps(response)
        }
    
    elif path.startswith("/api/chat") and method == "POST":
        # Parse the request body
        try:
            body = json.loads(event.get("body", "{}"))
            message = body.get("message", "")
            context = body.get("context", "")
        except json.JSONDecodeError:
            return {
                "statusCode": 400,
                "headers": headers,
                "body": json.dumps({"error": "Invalid JSON in request body"})
            }
        
        # Generate a response based on the message
        response_text = generate_response(message, context)
        
        response = {
            "response": response_text,
            "sources": ["module1_ros2_basics", "module2_simulation", "module3_nvidia_isaac"]
        }
        
        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps(response)
        }
    
    elif path.startswith("/api/health"):
        return {
            "statusCode": 200,
            "headers": headers,
            "body": json.dumps({"status": "healthy"})
        }
    
    else:
        return {
            "statusCode": 404,
            "headers": headers,
            "body": json.dumps({"error": "Not found"})
        }

def generate_response(message: str, context: str = ""):
    """Generate a response based on the message"""
    message_lower = message.lower()
    
    # Simple rule-based responses
    if "ros" in message_lower or "ros 2" in message_lower:
        return "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It provides a publish-subscribe messaging model optimized for robotics applications. ROS 2 is crucial for connecting AI algorithms with physical robotic systems."
    elif "urdf" in message_lower:
        return "URDF (Unified Robot Description Format) is an XML format used to describe robotic models in ROS. It defines the physical structure of a robot including links (rigid bodies), joints (connections between links), and visual/inertial properties."
    elif "gazebo" in message_lower or "simulation" in message_lower:
        return "Gazebo is a physics-based simulation environment used in robotics for testing algorithms. It simulates realistic environments, sensors, and robot dynamics before deploying on real hardware."
    elif "nvidia" in message_lower or "isaac" in message_lower:
        return "NVIDIA Isaac is a robotics platform that provides simulation tools, perception algorithms, and navigation capabilities. Isaac Sim offers photorealistic simulation, while Isaac ROS provides hardware-accelerated processing modules."
    elif "chat" in message_lower or "hello" in message_lower or "help" in message_lower:
        return "Hello! I'm your Physical AI & Humanoid Robotics assistant. Ask me about ROS 2, URDF, robotics simulation, NVIDIA Isaac, or Humanoid Robotics concepts."
    else:
        # Default response
        return f"I received your question: '{message}'. In a full implementation, I would search the textbook content for relevant information and provide a detailed answer. For now, I can provide information about ROS 2, URDF, Gazebo, NVIDIA Isaac, and other robotics topics."

# This is the entry point for Vercel serverless functions
def handler(event, context):
    return handle_request(event, context)