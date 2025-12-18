import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'intro',
    'features-demo',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System',
      items: [
        {
          type: 'category',
          label: 'Chapter 1: ROS 2 Fundamentals',
          items: [
            'module-1-robotic-nervous-system/chapter-1-ros2-fundamentals/ros2-nervous-system'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 2: Python Agents & Robot Control',
          items: [
            'module-1-robotic-nervous-system/chapter-2-python-agents/python-agents-control'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 3: Modeling Humanoids with URDF',
          items: [
            'module-1-robotic-nervous-system/chapter-3-urdf-modeling/urdf-humanoid-modeling'
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        {
          type: 'category',
          label: 'Chapter 1: Gazebo Fundamentals',
          items: [
            'module-2-digital-twin/chapter-1-gazebo-fundamentals/gazebo-fundamentals'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 2: Sensor Simulation',
          items: [
            'module-2-digital-twin/chapter-2-sensor-simulation/sensor-simulation'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 3: Unity Visualization',
          items: [
            'module-2-digital-twin/chapter-3-unity-visualization/unity-visualization'
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        {
          type: 'category',
          label: 'Chapter 1: NVIDIA Isaac Sim',
          items: [
            'module-3-ai-robot-brain/chapter-1-nvidia-isaac-sim/nvidia-isaac-sim'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 2: Isaac ROS',
          items: [
            'module-3-ai-robot-brain/chapter-2-isaac-ros/isaac-ros'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 3: Nav2 Bipedal Navigation',
          items: [
            'module-3-ai-robot-brain/chapter-3-nav2-bipedal-navigation/nav2-bipedal-navigation'
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        {
          type: 'category',
          label: 'Chapter 1: Voice-to-Action',
          items: [
            'module-4-vision-language-action/chapter-1-voice-to-action/voice-to-action'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 2: Cognitive Planning',
          items: [
            'module-4-vision-language-action/chapter-2-cognitive-planning/cognitive-planning'
          ]
        },
        {
          type: 'category',
          label: 'Chapter 3: Capstone - Autonomous Humanoid',
          items: [
            'module-4-vision-language-action/chapter-3-capstone-autonomous-humanoid/capstone-autonomous-humanoid'
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'Tutorial Basics',
      items: ['tutorial-basics/create-a-document', 'tutorial-basics/create-a-page', 'tutorial-basics/congratulations'],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
