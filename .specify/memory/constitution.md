<!--
Sync Impact Report:
- Version change: N/A (initial creation) -> 0.1.0
- Modified principles: All (initial creation)
- Added sections: All (initial creation)
- Removed sections: None
- Templates requiring updates:
    - .specify/templates/plan-template.md: ⚠ pending
    - .specify/templates/spec-template.md: ⚠ pending
    - .specify/templates/tasks-template.md: ⚠ pending
    - .specify/templates/commands/sp.constitution.md: ✅ updated (this file)
    - .specify/templates/commands/sp.phr.md: ⚠ pending
    - .specify/templates/commands/sp.specify.md: ⚠ pending
    - .specify/templates/commands/sp.plan.md: ⚠ pending
    - .specify/templates/commands/sp.tasks.md: ⚠ pending
    - .specify/templates/commands/sp.implement.md: ⚠ pending
    - .specify/templates/commands/sp.git.commit_pr.md: ⚠ pending
    - .specify/templates/commands/sp.clarify.md: ⚠ pending
    - .specify/templates/commands/sp.checklist.md: ⚠ pending
    - .specify/templates/commands/sp.analyze.md: ⚠ pending
    - .specify/templates/commands/sp.adr.md: ⚠ pending
- Follow-up TODOs: None
-->
# Unified Book + RAG Chatbot on Physical AI & Humanoid Robotics Constitution

## Core Principles

### Technical Accuracy
Technical accuracy must be validated through primary robotics, ROS 2, Gazebo, Unity, NVIDIA Isaac, and VLA documentation.

### Clear Explanations
Explanations must be clear for an audience with intermediate computer science and AI background.

### Reproducibility
All examples, code snippets, and robotics pipelines must be reproducible.

### Rigor in Coverage
Rigor must be maintained in coverage of physical AI concepts (simulation, perception, control, planning, VLA architectures).

### Consistent Spec-Driven Authoring
Consistent Spec-Driven authoring must be followed using Spec-Kit Plus and Claude Code.

## Key Standards

### Grounded Technical Claims
All technical claims must be grounded in verifiable sources (official docs, peer-reviewed robotics papers, IEEE/ACM publications).

### Academic/Industrial Research Reference
A minimum of 40% of conceptual explanations should refer to academic or industrial research sources.

### Writing Clarity
Writing must maintain high clarity: Flesch-Kincaid Grade 10–12.

### Deterministic & Reproducible Artifacts
All system diagrams, URDF snippets, ROS 2 examples, and workflow illustrations must be deterministic and reproducible.

### Module Mapping
Every module must clearly map to the quarter syllabus and contribute to the final capstone deliverable.

## Book Requirements

### Format
The book must be in Docusaurus v3 site format deployed through GitHub Pages.

### Structure
The structure must be a unified multi-module book with diagrams, code samples, simulation workflows, and RAG chatbot docs.

### Minimum Length
The book must have a minimum length of 8–12 chapters with step-by-step coverage:
* Module 1 — The Robotic Nervous System (ROS 2)
* Module 2 — The Digital Twin (Gazebo & Unity)
* Module 3 — The AI-Robot Brain (NVIDIA Isaac)
* Module 4 — Vision-Language-Action (VLA)
* Capstone — The Autonomous Humanoid

### Code Blocks
All code blocks must be directly executable or explain precise environment constraints.

### File Structure
File structure must conform to Spec-Kit Plus conventions.

## RAG Chatbot Requirements

### Implementation
Retrieval-Augmented Generation must be implemented over the entire book.

### User Interaction
Users must be able to:
* Ask questions about any chapter.
* Select arbitrary text and ask context-specific questions.

### Stack
The stack must include:
* Backend: FastAPI
* Databases: Neon Serverless Postgres + Qdrant Cloud Free Tier
* Embedding + Chat Interactions: OpenAI Agents / ChatKit SDK

### Retrieval Quality
Retrieval must be deterministic, source-attributed, and robust against hallucinations.

### LLM Answer Citation
All LLM answers must cite the exact section / page of the book when applicable.

## Source & Citation Standards

### Factual Statement Sourcing
All factual statements must map to at least one source:
* peer-reviewed research
* robotics documentation (ROS 2, Gazebo, Unity, Isaac, OpenAI, etc.)
* whitepapers from NVIDIA, Open Robotics, Unity, etc.

### Citation Format
Citation format must be APA.

### Claim Verification
No unverified claims or hallucinated APIs are allowed.

### Plagiarism
Zero tolerance for plagiarism; every chapter must pass a plagiarism audit before inclusion.

## Constraints

### Book Length
Book length is flexible, but a minimum of 25,000–40,000 words across all modules.

### Code Accuracy
All provided examples must compile, run, or simulate in the specified environments.

### Diagram Generation
All diagrams must be generated through deterministic tools (e.g., Mermaid, Spec-Kit Plus assets).

### Chatbot Deployment
The Chatbot must run locally and via GitHub Pages embedding.

## Success Criteria

### Book Build & Deployment
The entire book must build correctly with Docusaurus and deploy cleanly to GitHub Pages.

### RAG Chatbot Accuracy
The RAG chatbot must accurately answer user questions using only book content.

### Robotics Pipeline Correctness
All robotics pipelines (ROS 2, Gazebo, Isaac, VLA flows) must be correct, traceable, and reproducible.

### Module Integration
All modules must integrate smoothly into a unified textbook narrative.

### Capstone Demonstration
The Capstone section must demonstrate a full autonomous humanoid pipeline:
* voice input (Whisper)
* LLM interpretation
* ROS 2 action planning
* SLAM / navigation
* object recognition
* manipulation sequence

## Governance

### Amendment Procedure
Amendments to this constitution require a formal proposal, review by project architects, and a majority approval from the core development team. All amendments must be documented with rationale and versioned.

### Versioning Policy
The constitution version will increment according to semantic versioning rules:
- MAJOR: Backward incompatible governance/principle removals or redefinitions.
- MINOR: New principle/section added or materially expanded guidance.
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements.

### Compliance Review
All pull requests and code reviews must verify compliance with the principles and standards outlined in this constitution.

**Version**: 0.1.0 | **Ratified**: 2025-12-07 | **Last Amended**: 2025-12-07
