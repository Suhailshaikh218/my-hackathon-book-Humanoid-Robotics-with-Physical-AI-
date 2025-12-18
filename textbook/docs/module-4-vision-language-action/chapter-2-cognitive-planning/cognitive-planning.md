---
sidebar_position: 2
---

# Chapter 2: Cognitive Planning - LLMs for Natural Language to Robot Action Translation

## Introduction

Cognitive planning represents the bridge between human language understanding and robot action execution. In this chapter, we explore how Large Language Models (LLMs) can translate high-level natural language commands into detailed sequences of robotic actions, enabling humanoid robots to perform complex tasks based on human instructions without explicit programming for each scenario.

This chapter covers the implementation of LLM-based cognitive planning systems that can interpret natural language and generate executable robot behaviors.

## Cognitive Planning Architecture

### The Planning Pipeline

Cognitive planning in humanoid robots involves several key stages:

1. **Command Interpretation**: Understanding the intent behind natural language
2. **Task Decomposition**: Breaking complex tasks into subtasks
3. **Action Sequencing**: Ordering actions for optimal execution
4. **Constraint Checking**: Ensuring actions are physically feasible
5. **Execution Planning**: Generating detailed action commands
6. **Monitoring and Adaptation**: Adjusting plan based on execution feedback

### LLM Integration Approaches

There are several approaches to integrating LLMs with robotic planning:

- **Prompt Engineering**: Carefully crafted prompts for specific planning tasks
- **Fine-tuning**: Specialized models trained on robot commands
- **Function Calling**: LLMs that can call specific robot functions
- **Chain-of-Thought**: Models that explain their planning reasoning

## Implementing LLM-Based Planning

### Planning with OpenAI GPT Models

```python
import openai
import json
from typing import Dict, List, Any
import asyncio

class LLMBasedPlanner:
    def __init__(self, api_key: str):
        openai.api_key = api_key
        self.client = openai.AsyncOpenAI(api_key=api_key)
        
    async def plan_task(self, natural_language_command: str, robot_capabilities: Dict) -> Dict:
        """Plan a task based on natural language command"""
        
        # Create a detailed prompt for the LLM
        prompt = self.create_planning_prompt(natural_language_command, robot_capabilities)
        
        try:
            response = await self.client.chat.completions.create(
                model="gpt-4-turbo",  # Use appropriate model
                messages=[
                    {"role": "system", "content": self.get_system_prompt()},
                    {"role": "user", "content": prompt}
                ],
                functions=[
                    {
                        "name": "execute_navigation",
                        "description": "Move the robot to a specific location",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "location": {"type": "string", "description": "Target location"},
                                "approach_vector": {"type": "array", "items": {"type": "number"}, "description": "Preferred approach direction"}
                            },
                            "required": ["location"]
                        }
                    },
                    {
                        "name": "execute_manipulation",
                        "description": "Manipulate an object",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "action": {"type": "string", "enum": ["pick", "place", "grasp", "release"]},
                                "object": {"type": "string", "description": "Object to manipulate"},
                                "location": {"type": "string", "description": "Location for placement"}
                            },
                            "required": ["action", "object"]
                        }
                    },
                    {
                        "name": "execute_social_behavior",
                        "description": "Perform social interaction",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "behavior": {"type": "string", "enum": ["greet", "wave", "follow", "express_emotion"]},
                                "target": {"type": "string", "description": "Person or object to interact with"}
                            },
                            "required": ["behavior"]
                        }
                    }
                ],
                function_call="auto"
            )
            
            # Process the response
            return self.process_planning_response(response)
            
        except Exception as e:
            return {"error": str(e), "plan": []}
            
    def create_planning_prompt(self, command: str, capabilities: Dict) -> str:
        """Create a detailed prompt for task planning"""
        return f"""
        Task: Convert the following natural language command into a sequence of robotic actions.
        
        Command: "{command}"
        
        Robot Capabilities:
        - Navigation: {capabilities.get('navigation', 'Unknown')}
        - Manipulation: {capabilities.get('manipulation', 'Unknown')}
        - Perception: {capabilities.get('perception', 'Unknown')}
        - Social Interaction: {capabilities.get('social', 'Unknown')}
        
        Requirements:
        1. Break down the task into atomic actions
        2. Consider environmental constraints
        3. Ensure action sequence is logical and efficient
        4. Account for robot's physical limitations
        
        For each action, specify:
        - Action type (navigation, manipulation, perception, social)
        - Parameters needed for execution
        - Dependencies on previous actions
        - Expected outcomes
        
        Return the action sequence in a structured format.
        """
        
    def get_system_prompt(self) -> str:
        """System prompt for the planning task"""
        return """
        You are an expert robot task planner. Your role is to convert high-level natural language commands 
        into detailed sequences of robotic actions. Consider the robot's capabilities, environmental constraints, 
        and logical task flow. Always prioritize safety and feasibility of actions.
        
        Use the provided functions to specify robot actions. Ensure the sequence is executable and 
        accounts for the robot's physical limitations.
        """
        
    def process_planning_response(self, response) -> Dict:
        """Process the LLM response into a structured plan"""
        plan = []
        
        if hasattr(response.choices[0].message, 'function_call'):
            # Process function calls from the response
            for choice in response.choices:
                if hasattr(choice.message, 'function_call'):
                    function_call = choice.message.function_call
                    plan.append({
                        "function": function_call.name,
                        "arguments": json.loads(function_call.arguments),
                        "description": choice.message.content or ""
                    })
        else:
            # Process text response
            content = response.choices[0].message.content
            
            # Parse the content into a structured plan
            # This would involve natural language processing of the response
            plan = self.parse_text_plan(content)
            
        return {"plan": plan, "raw_response": response.choices[0].message.content}
        
    def parse_text_plan(self, text_plan: str) -> List[Dict]:
        """Parse text-based plan into structured format"""
        # This is a simplified parser - in practice, use more sophisticated parsing
        lines = text_plan.split('\n')
        plan = []
        
        for line in lines:
            if 'navigation' in line.lower():
                plan.append({
                    "function": "execute_navigation",
                    "arguments": {"location": "default_location"},
                    "description": line.strip()
                })
            elif 'manipulation' in line.lower() or 'grasp' in line.lower():
                plan.append({
                    "function": "execute_manipulation", 
                    "arguments": {"action": "grasp", "object": "default_object"},
                    "description": line.strip()
                })
        
        return plan
```

## Task Decomposition and Hierarchical Planning

### Breaking Down Complex Commands

Complex commands need to be decomposed into manageable subtasks:

```python
class TaskDecomposer:
    def __init__(self):
        self.subtask_templates = {
            "fetch_object": [
                "localize_object",
                "navigate_to_object",
                "verify_approach",
                "grasp_object",
                "verify_grasp",
                "navigate_to_destination",
                "place_object"
            ],
            "clean_room": [
                "survey_environment",
                "identify_dirty_areas",
                "locate_cleaning_tools",
                "navigate_to_area",
                "clean_area",
                "verify_cleanliness",
                "repeat_until_complete"
            ],
            "serve_beverage": [
                "identify_requester",
                "locate_beverage",
                "navigate_to_beverage",
                "grasp_beverage",
                "navigate_to_requester",
                "offer_beverage",
                "monitor_acceptance"
            ]
        }
    
    def decompose_task(self, command: str, context: Dict) -> List[Dict]:
        """Decompose a high-level command into subtasks"""
        # Use LLM to identify task type and decompose accordingly
        subtasks = self.identify_and_decompose(command, context)
        
        # Add context and dependencies to each subtask
        structured_subtasks = []
        for i, subtask in enumerate(subtasks):
            structured_subtasks.append({
                "id": i,
                "description": subtask,
                "dependencies": [i-1] if i > 0 else [],  # Previous task dependency
                "context": context,
                "estimated_time": self.estimate_execution_time(subtask),
                "resources": self.identify_resources_needed(subtask)
            })
        
        return structured_subtasks
    
    def identify_and_decompose(self, command: str, context: Dict) -> List[str]:
        """Use reasoning to decompose the task"""
        # This could use an LLM to reason about task decomposition
        # For now, using template matching as a simple example
        command_lower = command.lower()
        
        for template_name, template_steps in self.subtask_templates.items():
            if template_name in command_lower or any(keyword in command_lower for keyword in template_name.split('_')):
                return template_steps
        
        # If no template matches, return a simple generic decomposition
        return ["analyze_command", "plan_actions", "execute_plan", "verify_completion"]
```

## Context-Aware Planning

### Maintaining World State

Cognitive planning must maintain awareness of the robot's environment and state:

```python
class WorldState:
    def __init__(self):
        self.known_objects = {}
        self.robot_pose = [0, 0, 0]  # x, y, theta
        self.robot_status = "idle"
        self.environment_map = {}
        self.user_preferences = {}
        self.temporal_context = {}
        
    def update_object_location(self, obj_id: str, location: Dict):
        """Update location of a known object"""
        if obj_id not in self.known_objects:
            self.known_objects[obj_id] = {}
        self.known_objects[obj_id]["location"] = location
        self.known_objects[obj_id]["last_seen"] = self.get_current_time()
        
    def get_reachable_objects(self) -> List[str]:
        """Get objects within robot's reach"""
        reachable_objects = []
        robot_x, robot_y, _ = self.robot_pose
        
        for obj_id, obj_data in self.known_objects.items():
            obj_x = obj_data["location"]["x"]
            obj_y = obj_data["location"]["y"]
            
            distance = ((obj_x - robot_x)**2 + (obj_y - robot_y)**2)**0.5
            if distance < 2.0:  # Within 2 meters (adjust based on robot capabilities)
                reachable_objects.append(obj_id)
                
        return reachable_objects
        
    def predict_action_effects(self, action: Dict) -> Dict:
        """Predict the effects of executing an action"""
        effects = {}
        
        if action["function"] == "execute_navigation":
            # Update robot pose to target location
            effects["robot_pose"] = action["arguments"]["location"]
            effects["robot_status"] = "navigating"
            
        elif action["function"] == "execute_manipulation":
            obj = action["arguments"]["object"]
            if action["arguments"]["action"] == "pick":
                effects[f"holding_{obj}"] = True
                effects[f"at_location_{obj}"] = "robot_gripper"
            elif action["arguments"]["action"] == "place":
                effects[f"holding_{obj}"] = False
                effects[f"at_location_{obj}"] = action["arguments"]["location"]
                
        return effects
```

## Integration with ROS 2 Planning Systems

### ROS 2 Action Integration

```python
import rclpy
from rclpy.node import Node
from rclpy.action import ActionClient
from rclpy.callback_groups import ReentrantCallbackGroup
from nav2_msgs.action import NavigateToPose
from geometry_msgs.msg import PoseStamped

class CognitivePlannerNode(Node):
    def __init__(self):
        super().__init__('cognitive_planner')
        
        # Initialize LLM-based planner
        api_key = self.declare_parameter('openai_api_key', '').value
        self.llm_planner = LLMBasedPlanner(api_key) if api_key else None
        
        # Initialize world state
        self.world_state = WorldState()
        
        # ROS 2 interfaces
        self.nav_client = ActionClient(self, NavigateToPose, 'navigate_to_pose')
        
        # Publishers and subscribers
        self.command_sub = self.create_subscription(
            String, 'natural_language_command', self.command_callback, 10
        )
        
        self.plan_pub = self.create_publisher(
            String, 'planned_actions', 10
        )
        
        # World state subscribers
        self.object_pose_sub = self.create_subscription(
            ObjectPoseArray, '/detected_objects', self.update_object_poses, 10
        )
        
        self.robot_pose_sub = self.create_subscription(
            PoseStamped, '/robot_pose', self.update_robot_pose, 10
        )
        
        # Context update timer
        self.context_update_timer = self.create_timer(1.0, self.update_context)
        
    async def command_callback(self, msg):
        """Process natural language command"""
        if not self.llm_planner:
            self.get_logger().error("LLM planner not initialized - need API key")
            return
            
        try:
            # Get robot capabilities
            robot_capabilities = self.get_robot_capabilities()
            
            # Plan the task using LLM
            plan = await self.llm_planner.plan_task(msg.data, robot_capabilities)
            
            if "error" in plan:
                self.get_logger().error(f"Planning error: {plan['error']}")
                return
            
            # Execute the plan
            await self.execute_plan(plan)
            
            # Publish the plan for monitoring
            plan_msg = String()
            plan_msg.data = json.dumps(plan)
            self.plan_pub.publish(plan_msg)
            
        except Exception as e:
            self.get_logger().error(f"Error processing command: {e}")
            
    def get_robot_capabilities(self) -> Dict:
        """Get current robot capabilities"""
        return {
            "navigation": {
                "max_speed": 0.5,
                "min_turn_radius": 0.3,
                "sensors": ["lidar", "camera", "imu"]
            },
            "manipulation": {
                "max_reach": 1.0,
                "payload": 2.0,
                "end_effector": "gripper"
            },
            "perception": {
                "camera_resolution": [640, 480],
                "fov": 90,
                "object_detection": True
            },
            "social": {
                "speech_synthesis": True,
                "face_display": True,
                "gesture_control": True
            }
        }
        
    async def execute_plan(self, plan: Dict):
        """Execute the planned actions"""
        for action in plan.get("plan", []):
            try:
                result = await self.execute_action(action)
                if not result.success:
                    self.get_logger().error(f"Action failed: {action}")
                    break
            except Exception as e:
                self.get_logger().error(f"Error executing action: {e}")
                break
                
    async def execute_action(self, action: Dict) -> Dict:
        """Execute a single action"""
        if action["function"] == "execute_navigation":
            return await self.execute_navigation_action(action["arguments"])
        elif action["function"] == "execute_manipulation":
            return await self.execute_manipulation_action(action["arguments"])
        elif action["function"] == "execute_social_behavior":
            return await self.execute_social_action(action["arguments"])
        else:
            self.get_logger().warn(f"Unknown action function: {action['function']}")
            return {"success": False, "message": "Unknown action"}
            
    async def execute_navigation_action(self, args: Dict) -> Dict:
        """Execute navigation action"""
        goal_msg = NavigateToPose.Goal()
        
        # Set target pose based on location name or coordinates
        if "coordinates" in args:
            goal_msg.pose.pose.position.x = args["coordinates"][0]
            goal_msg.pose.position.y = args["coordinates"][1]
        else:
            # Look up location in known locations
            location = await self.lookup_location(args["location"])
            goal_msg.pose.pose.position.x = location.x
            goal_msg.pose.pose.position.y = location.y
            
        # Send navigation goal
        self.nav_client.wait_for_server()
        goal_handle = await self.nav_client.send_goal_async(goal_msg)
        
        if not goal_handle.accepted:
            return {"success": False, "message": "Navigation goal rejected"}
            
        result = await goal_handle.get_result_async()
        return {"success": result.result.status == 3, "message": "Navigation completed"}
```

## Plan Monitoring and Adaptation

### Handling Plan Execution Failures

```python
class PlanMonitor:
    def __init__(self, cognitive_planner):
        self.planner = cognitive_planner
        self.current_plan = []
        self.executed_actions = []
        self.failed_action = None
        
    def monitor_execution(self, action: Dict, result: Dict) -> bool:
        """Monitor action execution and detect failures"""
        if not result["success"]:
            self.failed_action = {
                "action": action,
                "result": result,
                "context": self.planner.world_state
            }
            
            # Try to recover from failure
            recovery_success = self.attempt_recovery()
            
            if not recovery_success:
                # Request new plan from LLM
                new_plan = self.request_new_plan()
                if new_plan:
                    self.current_plan = new_plan
                    return True
                else:
                    return False
                    
        else:
            self.executed_actions.append(action)
            return True
            
    def attempt_recovery(self) -> bool:
        """Attempt to recover from action failure"""
        failed_action = self.failed_action["action"]
        failure_context = self.failed_action["result"]
        
        # Different recovery strategies based on action type
        if failed_action["function"] == "execute_navigation":
            return self.recover_navigation_failure(failed_action, failure_context)
        elif failed_action["function"] == "execute_manipulation":
            return self.recover_manipulation_failure(failed_action, failure_context)
        else:
            return False
            
    def recover_navigation_failure(self, action: Dict, failure: Dict) -> bool:
        """Recover from navigation failure"""
        # Example: Try alternative path
        self.planner.get_logger().info("Attempting navigation recovery...")
        
        # Could implement various strategies:
        # - Use alternative navigation algorithm
        # - Request clearer destination information
        # - Use different approach vector
        # - Ask for human assistance
        
        return False  # Placeholder - implement recovery logic
        
    def request_new_plan(self) -> List[Dict]:
        """Request new plan from LLM considering failure"""
        if not self.planner.llm_planner:
            return []
            
        original_command = self.get_original_command()
        failure_description = self.describe_failure()
        
        # Create new planning prompt considering the failure
        recovery_prompt = f"""
        Original command: {original_command}
        Action that failed: {self.failed_action['action']}
        Failure details: {failure_description}
        
        Please create a new plan that addresses the failure and achieves the original goal.
        Consider alternative approaches that might be more robust.
        """
        
        # In practice, this would call the planner again with the recovery prompt
        # For now, return empty list as placeholder
        return []
```

## Safety and Validation

### Plan Safety Checking

```python
class SafetyValidator:
    def __init__(self):
        self.safety_rules = {
            "collision_avoidance": True,
            "physical_limits": True,
            "social_norms": True,
            "environmental_constraints": True
        }
        
    def validate_plan(self, plan: List[Dict], world_state: WorldState) -> Dict:
        """Validate plan for safety and feasibility"""
        validation_results = {
            "is_safe": True,
            "issues": [],
            "modified_plan": plan.copy()
        }
        
        for i, action in enumerate(plan):
            # Check collision avoidance
            if not self.check_collision_safety(action, world_state):
                validation_results["is_safe"] = False
                validation_results["issues"].append(f"Action {i} may cause collision")
                
            # Check physical limits
            if not self.check_physical_feasibility(action, world_state):
                validation_results["is_safe"] = False
                validation_results["issues"].append(f"Action {i} exceeds physical limits")
                
            # Check for social appropriateness
            if not self.check_social_appropriateness(action, world_state):
                validation_results["issues"].append(f"Action {i} may not be socially appropriate")
                # This might be a warning rather than a safety issue
                
        return validation_results
        
    def check_collision_safety(self, action: Dict, world_state: WorldState) -> bool:
        """Check if action could cause a collision"""
        if action["function"] != "execute_navigation":
            return True
            
        # Check navigation path for obstacles
        path = self.calculate_navigation_path(action["arguments"], world_state)
        for waypoint in path:
            if self.is_obstacle_near(waypoint, world_state):
                return False
        return True
        
    def check_physical_feasibility(self, action: Dict, world_state: WorldState) -> bool:
        """Check if robot can physically perform the action"""
        # Implementation would check joint limits, payload capacity, etc.
        return True  # Placeholder
        
    def check_social_appropriateness(self, action: Dict, world_state: WorldData) -> bool:
        """Check if action is socially appropriate"""
        # Implementation would consider social context, cultural norms, etc.
        return True  # Placeholder
```

## Performance Optimization

### Caching and Efficiency

```python
from functools import lru_cache
import pickle

class OptimizedCognitivePlanner:
    def __init__(self, api_key: str):
        self.planner = LLMBasedPlanner(api_key)
        self.plan_cache = {}
        self.max_cache_size = 1000
        
    def get_cached_plan(self, command: str, context_hash: str) -> Dict:
        """Retrieve plan from cache if available"""
        cache_key = f"{command}_{context_hash}"
        
        if cache_key in self.plan_cache:
            return self.plan_cache[cache_key]
        return None
        
    def cache_plan(self, command: str, context_hash: str, plan: Dict):
        """Cache a plan for future use"""
        cache_key = f"{command}_{context_hash}"
        
        if len(self.plan_cache) >= self.max_cache_size:
            # Remove oldest entries (simple FIFO)
            oldest_key = next(iter(self.plan_cache))
            del self.plan_cache[oldest_key]
            
        self.plan_cache[cache_key] = plan
```

## Integration with Vision Systems

### Vision-Language Integration

```python
class VisionLanguagePlanner:
    def __init__(self, llm_planner, vision_system):
        self.llm_planner = llm_planner
        self.vision_system = vision_system
        
    async def plan_with_vision(self, command: str, current_scene: Dict) -> Dict:
        """Plan considering current visual scene"""
        # Enrich command with visual context
        enriched_command = self.enrich_command_with_vision(command, current_scene)
        
        # Plan using enriched command
        plan = await self.llm_planner.plan_task(enriched_command, 
                                              self.get_robot_capabilities())
        return plan
        
    def enrich_command_with_vision(self, command: str, scene: Dict) -> str:
        """Add visual context to command for better planning"""
        visual_context = f"""
        Current scene: {scene['description']}
        Visible objects: {', '.join(scene['objects'])}
        Spatial relationships: {scene['spatial_layout']}
        Notable features: {scene['features']}
        """
        
        return f"{command}\n\nVisual Context:\n{visual_context}"
```

## References

- Achiam, J., et al. (2023). *GPT-4 Technical Report*. OpenAI.
- Brohan, C., et al. (2022). *RT-1: Robotics Transformer for Real-World Control at Scale*. Google Research.
- Huang, S., et al. (2022). *Collaboration with Large Language Models for Embodied Tasks*. arXiv.

## Summary

Cognitive planning using LLMs enables humanoid robots to translate high-level natural language commands into executable action sequences. By combining task decomposition, context awareness, and safety validation, these systems can handle complex, ambiguous commands that would be difficult to program explicitly. The integration of LLMs with robotic systems represents a significant advancement in natural human-robot interaction.

In the next and final chapter, we'll bring together all the concepts from this textbook in a comprehensive capstone project of an autonomous humanoid robot.