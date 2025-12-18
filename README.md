# Physical AI & Humanoid Robotics - AI Native Textbook

This is an AI-native technical textbook on Physical AI and Humanoid Robotics, built using Docusaurus and the Spec-Kit Plus methodology. The book focuses on bridging the gap between digital AI and physical robotic systems.

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Installation](#installation)
5. [Usage](#usage)
6. [Modules](#modules)
7. [RAG Chatbot](#rag-chatbot)
8. [Contributing](#contributing)
9. [License](#license)

## Overview

This textbook teaches students how to create AI systems that function in reality and comprehend physical laws. It covers:
- ROS 2 fundamentals for robot control
- Physics simulation with Gazebo and Unity
- NVIDIA Isaac platform for advanced perception
- Vision-Language-Action systems for embodied intelligence

## Features

- **Modular Learning Path**: Four comprehensive modules covering all aspects of Physical AI
- **Interactive Content**: Code examples and hands-on exercises
- **AI-Powered Chatbot**: Integrated RAG system for answering questions
- **Academic Rigor**: Proper citations following APA format
- **Spec-Driven Development**: Using Spec-Kit Plus methodology

## Architecture

### Frontend (Textbook)
- **Framework**: Docusaurus v3.9.2
- **Language**: TypeScript
- **Deployment**: GitHub Pages
- **AI Integration**: Claude Code and Spec-Kit Plus

### Backend (RAG Chatbot)
- **Framework**: FastAPI
- **Vector Database**: Qdrant
- **LLM Integration**: OpenAI
- **Architecture**: Retrieval-Augmented Generation (RAG)

## Installation

### Prerequisites
- Node.js >= 20.0
- Python 3.8+
- Git

### Setup Instructions

1. Clone the repository:
```bash
git clone [repository-url]
cd Book-Humanoid-Robotics-with-Physical-AI
```

2. Set up the frontend:
```bash
cd textbook
npm install
```

3. Set up the backend:
```bash
cd ../backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

4. Create environment files:
```bash
# For the backend
cd backend
cp .env.example .env
# Edit .env with your API keys
```

## Usage

### Running the Textbook Locally
```bash
cd textbook
npm start
```

### Running the Backend API
```bash
cd backend
uvicorn main:app --reload
```

### Building for Production
```bash
cd textbook
npm run build
```

## Modules

### Module 1: The Robotic Nervous System (ROS 2)
- ROS 2 architecture and core concepts
- Nodes, topics, services, and actions
- Python agents with rclpy
- URDF for robot modeling

### Module 2: The Digital Twin (Gazebo & Unity)
- Physics simulation and environment building
- Sensor simulation (LiDAR, cameras, IMUs)
- High-fidelity rendering

### Module 3: The AI-Robot Brain (NVIDIA Isaac™)
- Isaac Sim for photorealistic simulation
- Isaac ROS for hardware-accelerated processing
- Nav2 for path planning

### Module 4: Vision-Language-Action (VLA)
- Voice-to-action systems
- Cognitive planning with LLMs
- Autonomous humanoid capstone project

## RAG Chatbot

The integrated RAG chatbot allows users to ask questions about the textbook content and receive context-aware responses.

### How It Works
1. User asks a question
2. The system retrieves relevant documents from the vector database
3. An LLM generates a response based on the retrieved context
4. The response is displayed to the user

### Technologies Used
- OpenAI embeddings for document vectorization
- Qdrant for efficient similarity search
- LangChain for the RAG pipeline
- FastAPI for the backend API

## Spec-Kit Plus Integration

This project uses the Spec-Kit Plus methodology for specification-driven development:

- `/specs/`: Complete specifications for each module
- `/textbook/docs/`: Generated documentation content
- `.specify/`: Templates and scripts for the methodology

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add proper APA citations for any new content
5. Run tests (`npm test` in the textbook directory)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- The Docusaurus team for the excellent documentation framework
- The ROS 2 development team for the robotics middleware
- The Qdrant team for the vector database
- Panaversity for the AI-native educational approach

---
Built with ❤️ by the Panaversity team for the Physical AI & Humanoid Robotics course.