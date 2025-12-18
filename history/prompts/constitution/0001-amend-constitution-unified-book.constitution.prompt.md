---
id: 0001
title: Amend Constitution Unified Book
stage: constitution
date: 2025-12-07
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: User
command: /sp.constitution
labels: ["constitution", "amendment"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - N/A
---

## Prompt

```text
=== /sp.constitution

Project: Unified Book + RAG Chatbot on Physical AI & Humanoid Robotics

Core Principles:
- Technical accuracy validated through primary robotics, ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA documentation.
- Clear explanations for an audience with intermediate computer science and AI background.
- Reproducibility of all examples, code snippets, and robotics pipelines.
- Rigor in coverage of physical AI concepts (simulation, perception, control, planning, VLA architectures).
- Consistent Spec-Driven authoring using Spec-Kit Plus and Claude Code.

Key Standards:
- All technical claims must be grounded in verifiable sources (official docs, peer-reviewed robotics papers, IEEE/ACM publications).
- Minimum 40% of conceptual explanations should refer to academic or industrial research sources.
- Writing must maintain high clarity: Flesch-Kincaid Grade 10–12.
- All system diagrams, URDF snippets, ROS 2 examples, and workflow illustrations must be deterministic and reproducible.
- Every module must clearly map to the quarter syllabus and contribute to the final capstone deliverable.

Book Requirements:
- Format: Docusaurus v3 site deployed through GitHub Pages.
- Structure: Unified multi-module book with diagrams, code samples, simulation workflows, and RAG chatbot docs.
- Minimum length: 8–12 chapters with step-by-step coverage:
  * Module 1 — The Robotic Nervous System (ROS 2)
  * Module 2 — The Digital Twin (Gazebo & Unity)
  * Module 3 — The AI-Robot Brain (NVIDIA Isaac)
  * Module 4 — Vision-Language-Action (VLA)
  * Capstone — The Autonomous Humanoid
- All code blocks must be directly executable or explain precise environment constraints.
- File structure must conform to Spec-Kit Plus conventions.

RAG Chatbot Requirements:
- Implement Retrieval-Augmented Generation over the entire book.
- Users must be able to:
  * Ask questions about any chapter.
  * Select arbitrary text and ask context-specific questions.
- Stack:
  * Backend: FastAPI
  * Databases: Neon Serverless Postgres + Qdrant Cloud Free Tier
  * Embedding + Chat Interactions: OpenAI Agents / ChatKit SDK
- Retrieval must be deterministic, source-attributed, and robust against hallucinations.
- All LLM answers must cite the exact section / page of the book when applicable.

Source & Citation Standards:
- All factual statements must map to at least one source:
  * peer-reviewed research
  * robotics documentation (ROS 2, Gazebo, Unity, Isaac, OpenAI, etc.)
  * whitepapers from NVIDIA, Open Robotics, Unity, etc.
- Citation format: APA.
- No unverified claims or hallucinated APIs allowed.
- Zero tolerance for plagiarism; every chapter must pass a plagiarism audit before inclusion.

Constraints:
- Book length: flexible, but minimum 25,000–40,000 words across all modules.
- Code accuracy: all provided examples must compile, run, or simulate in the specified environments.
- All diagrams generated through deterministic tools (e.g., Mermaid, Spec-Kit Plus assets).
- Chatbot must run locally and via GitHub Pages embedding.

Success Criteria:
- Entire book builds correctly with Docusaurus and deploys cleanly to GitHub Pages.
- RAG chatbot accurately answers user questions using only book content.
- All robotics pipelines (ROS 2, Gazebo, Isaac, VLA flows) are correct, traceable, and reproducible.
- All modules integrate smoothly into a unified textbook narrative.
- Capstone section demonstrates a full autonomous humanoid pipeline:
  * voice input (Whisper)
  * LLM interpretation
  * ROS 2 action planning
  * SLAM / navigation
  * object recognition
  * manipulation sequence

=== end
```

## Response snapshot

The project constitution `.specify/memory/constitution.md` has been updated to version 0.1.0, incorporating the provided project details, core principles, and requirements for the Unified Book + RAG Chatbot on Physical AI & Humanoid Robotics.

## Outcome

- ✅ Impact: The project constitution has been successfully updated, establishing foundational principles and requirements.
- 🧪 Tests: N/A
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: None
- 🧠 Reflection: The PHR was created using agent-native tools due to the unavailability of the `create-phr.sh` script.

## Evaluation notes (flywheel)

- Failure modes observed: `create-phr.sh` script not found.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Investigate why `create-phr.sh` is missing/not executable.
