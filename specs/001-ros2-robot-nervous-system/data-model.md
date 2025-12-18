# Data Model: AI/Spec-Driven Book Content Structure

**Feature**: 001-ros2-robot-nervous-system
**Date**: December 17, 2025

## Content Entities

### Book
- name: String (e.g., "Physical AI & Humanoid Robotics")
- version: String (semantic versioning)
- modules: Array<Module>
- authors: Array<Author>
- publication_date: Date
- citation_style: String (e.g., "APA")

### Module
- id: String (e.g., "module-1-robotic-nervous-system")
- title: String
- description: String
- chapters: Array<Chapter>
- learning_objectives: Array<String>
- prerequisites: Array<String>

### Chapter
- id: String (e.g., "chapter-1-ros2-fundamentals")
- title: String
- content_path: String (file path in docs/)
- sections: Array<Section>
- learning_objectives: Array<String>
- exercises: Array<Exercise>
- references: Array<Reference>

### Section
- id: String
- title: String
- content: String (Markdown format)
- type: Enum (e.g., "concept", "tutorial", "example", "exercise")
- dependencies: Array<String> (other sections this requires)

### Exercise
- id: String
- title: String
- description: String
- difficulty: Enum ("beginner", "intermediate", "advanced")
- solution_path: String (optional path to solution)
- verification_steps: Array<String>

### Reference
- id: String
- type: Enum ("book", "article", "documentation", "tutorial", "paper")
- citation: String (APA format)
- url: String (optional)
- access_date: Date
- relevance: String (why this reference is included)

### CodeSample
- id: String
- language: String (e.g., "python", "xml", "bash")
- code: String (the actual code)
- description: String
- related_concepts: Array<String>
- usage_context: String

## Content Relationships

### Module - Chapter relationship
- One Module contains many Chapters
- Each Chapter belongs to exactly one Module
- Chapters are ordered within a Module

### Chapter - Section relationship  
- One Chapter contains many Sections
- Each Section belongs to exactly one Chapter
- Sections are ordered within a Chapter

### Chapter - Exercise relationship
- One Chapter may contain many Exercises
- Each Exercise belongs to exactly one Chapter (optional relationship)

### Chapter - Reference relationship
- One Chapter may reference many References
- References can be shared across multiple Chapters

## Content Metadata

### Frontmatter for Docusaurus Pages
```yaml
sidebar_position: Integer
description: String
keywords: Array<String>
authors: Array<String>
tags: Array<String>
```

### Content Validation Schema
- All content must pass Markdown validation
- Code samples must be syntactically correct
- Links must be valid (internal and external)
- Citations must follow APA format
- Learning objectives must be measurable

## Navigation Structure

### Sidebar Organization
- Module level (main categories)
- Chapter level (subcategories)  
- Section level (individual pages)
- Auto-generated from content structure

## Content Generation Pipeline

### Input Sources
1. Spec-Kit Plus specifications
2. Research documentation
3. Technical validation
4. AI-assisted content creation

### Output Targets
1. Docusaurus markdown files
2. Navigation configuration
3. Cross-references and linking
4. Code examples and assets