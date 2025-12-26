# This file provides a simplified API interface that's compatible with Vercel's serverless functions
import json
import os
from urllib.parse import parse_qs

# Environment variables
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")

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
        response = {"message": "Physical AI & Humanoid Robotics RAG Chatbot API"}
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
        
        # For now, return a simulated response
        # In a full implementation, this would call the RAG system
        response = {
            "response": f"Received: '{message}'. In a full implementation, this would search the textbook content and provide a context-aware response.",
            "sources": ["module1_ros2_basics", "module2_simulation"]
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

# This is the entry point for Vercel serverless functions
def main(event, context):
    return handle_request(event, context)

# Export the main handler function
handler = main