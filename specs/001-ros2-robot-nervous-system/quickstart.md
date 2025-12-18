# Quickstart Guide: AI/Spec-Driven Book on Physical AI & Humanoid Robotics

**Feature**: 001-ros2-robot-nervous-system
**Date**: December 17, 2025

## Getting Started

### Prerequisites
- Node.js >= 20.0
- Git
- Basic knowledge of command line tools
- Understanding of robotics concepts (helpful but not required)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd Book-Humanoid-Robotics-with-Physical-AI
   ```

2. **Navigate to the textbook directory**
   ```bash
   cd textbook
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Visit `http://localhost:3000` to view the documentation

### Verify Setup
- Ensure all pages load without errors
- Check that navigation works between modules and chapters
- Verify code samples display properly
- Confirm search functionality works

## Content Creation Workflow

### Adding New Content
1. Create new markdown files in the appropriate module directory
2. Update `sidebars.ts` to include your new content in the navigation
3. Use proper Docusaurus frontmatter for metadata
4. Test locally before committing changes

### Example Frontmatter
```markdown
---
sidebar_position: 2
description: "Learn about ROS 2 fundamentals and architecture"
keywords: ["ros2", "robotics", "middleware", "dds"]
---
```

## Content Standards

### Writing Style
- Use clear, accessible language for CS/robotics students
- Include practical examples with code
- Follow APA citation format
- Maintain consistent terminology

### Code Samples
- Include proper syntax highlighting
- Add explanatory comments
- Test all code examples
- Use realistic, meaningful examples

## Building for Production

### Local Build Test
```bash
npm run build
npm run serve
```

### Deployment
The site is configured for GitHub Pages deployment. Push changes to the main branch to trigger deployment.

## Content Structure

### Module 1: The Robotic Nervous System (ROS 2)
- Chapter 1: ROS 2 Fundamentals - The Robotic Nervous System
- Chapter 2: Python Agents & Robot Control using rclpy  
- Chapter 3: Modeling Humanoids with URDF

## Troubleshooting

### Common Issues
- **Build errors**: Check for syntax errors in markdown files
- **Broken links**: Use relative links between documentation pages
- **Missing assets**: Verify file paths are correct
- **Formatting issues**: Check Docusaurus markdown syntax

### Validation Commands
- `npm run build` - Test production build
- `npm run typecheck` - Check TypeScript files
- Manual review of new content for accuracy