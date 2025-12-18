---
sidebar_position: 3
---

# Chapter 3: Nav2 for Bipedal Humanoid Navigation

## Introduction

Navigation in humanoid robots presents unique challenges compared to wheeled robots. Unlike wheeled platforms that maintain continuous contact with the ground, bipedal robots must carefully plan paths that account for dynamic balance, limited support areas, and complex terrain traversal. The Navigation 2 (Nav2) stack provides a comprehensive framework, but requires specific configuration for humanoid robot navigation.

This chapter explores Nav2 configuration and customization for bipedal humanoid navigation, addressing the unique challenges of legged locomotion and dynamic balance.

## Challenges of Bipedal Navigation

### Fundamental Differences from Wheeled Navigation

Bipedal humanoid navigation differs from traditional mobile robot navigation in several key ways:

- **Dynamic Balance**: The robot must maintain balance throughout movement
- **Foot Placement**: Path planning must consider precise foot placement locations
- **Stability Constraints**: Paths must maintain stable support polygons
- **Kinematic Limitations**: Leg reach and joint constraints affect path feasibility
- **Ground Clearance**: Maintaining adequate clearance for foot swing

### Terrain Considerations

Humanoid robots have unique terrain requirements:

- **Step Height**: Ability to step over obstacles
- **Step Width**: Lateral step capabilities
- **Surface Stability**: Foot placement on stable surfaces
- **Slope Limitations**: Maximum navigable incline

## Nav2 Architecture for Humanoid Robots

### Standard Nav2 Components

Nav2 consists of several key components that need adaptation for humanoid navigation:

1. **Map Server**: Provides map data
2. **Lifecycle Manager**: Manages node lifecycles
3. **Local/Global Costmap**: Obstacle detection and path planning
4. **Global Planner**: Path planning from start to goal
5. **Local Planner**: Local trajectory execution
6. **Controller**: Low-level motion control
7. **Recovery Behaviors**: Failures and recovery

### Humanoid-Specific Modifications

For humanoid navigation, several components require specific modifications:

- **Costmap Layers**: Include stability constraints
- **Global Planner**: Account for step planning
- **Local Planner**: Generate footstep trajectories
- **Controller**: Interface with balance control systems

## Costmap Configuration for Humanoid Robots

### Custom Costmap Layers

Humanoid robots need specialized costmap layers to account for:

- **Stability Layer**: Identify stable foot placement locations
- **Step Height Layer**: Mark areas exceeding step capabilities
- **Surface Quality Layer**: Evaluate ground quality for foot placement

```yaml
# Example costmap parameters for humanoid robot
global_costmap:
  global_costmap:
    ros__parameters:
      update_frequency: 5.0
      publish_frequency: 2.0
      width: 100
      height: 100
      resolution: 0.05  # Higher resolution for precise foot placement
      origin_x: -25.0
      origin_y: -25.0
      robot_base_frame: base_link
      transform_tolerance: 0.1
      footprint: [[-0.3, -0.2], [-0.3, 0.2], [0.3, 0.2], [0.3, -0.2]]
      plugins:
        - {name: stability_layer, type: "nav2_costmap_2d::StabilityLayer"}
        - {name: obstacle_layer, type: "nav2_costmap_2d::ObstacleLayer"}
        - {name: inflation_layer, type: "nav2_costmap_2d::InflationLayer"}

local_costmap:
  local_costmap:
    ros__parameters:
      update_frequency: 10.0
      publish_frequency: 5.0
      width: 6.0
      height: 6.0
      resolution: 0.025  # Very high resolution for local foot placement
      robot_base_frame: base_link
      transform_tolerance: 0.1
      footprint: [[-0.3, -0.2], [-0.3, 0.2], [0.3, 0.2], [0.3, -0.2]]
      plugins:
        - {name: obstacle_layer, type: "nav2_costmap_2d::ObstacleLayer"}
        - {name: inflation_layer, type: "nav2_costmap_2d::InflationLayer"}
```

### Stability-Aware Path Planning

```python
# Example custom costmap layer for stability
from nav2_costmap_2d.layers import CostmapLayer
from nav2_costmap_2d import Costmap2D
from geometry_msgs.msg import Point
import numpy as np

class StabilityLayer(CostmapLayer):
    def __init__(self):
        super().__init__()
        
    def updateBounds(self, origin_x, origin_y, origin_z, 
                     new_orientation_x, new_orientation_y, 
                     new_orientation_z, new_orientation_w,
                     min_x, min_y, max_x, max_y):
        """Update stability bounds based on terrain analysis"""
        # Perform stability analysis on the costmap area
        self.stability_analysis(min_x, min_y, max_x, max_y)
        
    def updateCosts(self, master_grid, min_i, min_j, max_i, max_j):
        """Update costs based on stability analysis"""
        for i in range(min_i, max_i):
            for j in range(min_j, max_j):
                # Check if this cell is suitable for foot placement
                stability_score = self.evaluate_stability(i, j)
                
                if stability_score < 0.3:  # Very unstable
                    master_grid.setCost(i, j, 254)  # lethal obstacle
                elif stability_score < 0.7:  # somewhat unstable
                    master_grid.setCost(i, j, 150)  # higher cost

    def evaluate_stability(self, i, j):
        """Evaluate stability of a potential foot placement position"""
        # Check terrain roughness, slope, surface quality
        # Return value between 0 (unstable) and 1 (stable)
        pass
```

## Global Path Planning for Bipedal Robots

### Footstep-Aware Global Planner

Traditional global planners create smooth paths, but humanoid robots need paths that consider foot placement:

```python
# Custom global planner for humanoid path planning
from nav2_core import GlobalPlanner
from geometry_msgs.msg import PoseStamped
from nav_msgs.msg import Path
from builtin_interfaces.msg import Duration
import numpy as np

class HumanoidGlobalPlanner(GlobalPlanner):
    def __init__(self):
        super().__init__()
        self.logger = self.get_logger()
        
    def create_plan(self, context, start, goal, planner_id):
        """Create a global plan suitable for bipedal navigation"""
        # Plan path considering humanoid constraints
        path = Path()
        path.header.frame_id = "map"
        path.header.stamp = context.now().to_msg()
        
        # Generate waypoints that consider step limitations
        waypoints = self.generate_humanoid_waypoints(start, goal)
        
        for point in waypoints:
            pose = PoseStamped()
            pose.header.frame_id = "map"
            pose.pose.position.x = point[0]
            pose.pose.position.y = point[1]
            pose.pose.position.z = 0.0  # On the ground
            # Include orientation for direction of travel
            path.poses.append(pose)
            
        return path

    def generate_humanoid_waypoints(self, start, goal):
        """Generate waypoints considering humanoid step constraints"""
        # Implement A* or Dijkstra with humanoid-specific constraints
        # Consider maximum step length, step height, and stability
        waypoints = []
        
        # Example: Simple path with intermediate waypoints
        # that respect step limitations
        current_pos = np.array([start.pose.position.x, start.pose.position.y])
        goal_pos = np.array([goal.pose.position.x, goal.pose.position.y])
        
        # Move in steps that respect humanoid limitations
        max_step_length = 0.4  # Maximum step length for the robot
        
        while np.linalg.norm(goal_pos - current_pos) > max_step_length:
            direction = goal_pos - current_pos
            direction = direction / np.linalg.norm(direction)
            next_pos = current_pos + direction * max_step_length
            waypoints.append(next_pos)
            current_pos = next_pos
            
        # Add final waypoint to goal
        waypoints.append(goal_pos)
        
        return waypoints
```

### Step Planning Integration

The global plan needs to interface with step planning:

```yaml
# Parameters for humanoid path following
controller_server:
  ros__parameters:
    controller_frequency: 20.0
    min_x_velocity_threshold: 0.001
    min_y_velocity_threshold: 0.001
    min_theta_velocity_threshold: 0.001
    progress_checker_plugin: "progress_checker"
    goal_checker_plugin: "goal_checker"
    controller_plugins: ["FollowPathHumanoid"]
    
    # Humanoid-specific controller parameters
    FollowPathHumanoid:
      plugin: "nav2_mppi_controller::Controller"
      time_steps: 50
      control_frequency: 10
      velocity_samples: 4
      omega_samples: 4
      acceleration_samples: 2
      model_dt: 0.05
      xy_goal_tolerance: 0.2
      yaw_goal_tolerance: 0.1
      state_bounds_padding: [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2]
      control_duration: 0.1
      transform_tolerance: 0.1
      heading_point_x: 0.6
      heading_point_y: 0.0
      max_linear_speed: 0.5  # Lower for stability
      max_angular_speed: 0.5
      min_linear_speed: 0.05
      min_angular_speed: 0.1
```

## Local Path Following and Control

### Balance-Aware Local Planner

The local planner for humanoid robots must maintain balance while following paths:

```python
# Example humanoid local controller
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist
from nav_msgs.msg import Path
from sensor_msgs.msg import Imu
from std_msgs.msg import Float64MultiArray
from tf2_ros import TransformListener
import numpy as np

class HumanoidLocalController(Node):
    def __init__(self):
        super().__init__('humanoid_local_controller')
        
        # Publishers for humanoid-specific control
        self.footstep_pub = self.create_publisher(
            Path, '/footstep_plan', 10
        )
        self.balance_cmd_pub = self.create_publisher(
            Float64MultiArray, '/balance_commands', 10
        )
        self.cmd_vel_pub = self.create_publisher(
            Twist, '/cmd_vel', 10
        )
        
        # Subscribers
        self.global_path_sub = self.create_subscription(
            Path, '/global_plan', self.global_path_callback, 10
        )
        self.imu_sub = self.create_subscription(
            Imu, '/imu/data', self.imu_callback, 10
        )
        
        # Balance state
        self.current_balance = None
        self.global_path = None
        
        # Timer for control loop
        self.control_timer = self.create_timer(0.05, self.control_loop)
        
    def imu_callback(self, msg):
        """Update balance state from IMU data"""
        self.current_balance = {
            'roll': msg.orientation.x,
            'pitch': msg.orientation.y,
            'yaw': msg.orientation.z,
            'angular_velocity': [msg.angular_velocity.x, 
                                msg.angular_velocity.y, 
                                msg.angular_velocity.z]
        }
        
    def global_path_callback(self, msg):
        """Receive global path for humanoid to follow"""
        self.global_path = msg
        
    def control_loop(self):
        """Main control loop for humanoid navigation"""
        if self.global_path is None or self.current_balance is None:
            return
            
        # Check balance state
        if self.is_unstable():
            self.emergency_balance()
            return
            
        # Generate footstep plan based on global path
        footstep_plan = self.generate_footsteps()
        
        # Execute footstep plan while maintaining balance
        self.execute_footsteps(footstep_plan)
        
    def is_unstable(self):
        """Check if robot is approaching unstable state"""
        if self.current_balance is None:
            return False
            
        # Check if pitch or roll exceeds safe thresholds
        pitch_threshold = 0.3
        roll_threshold = 0.2
        
        return (abs(self.current_balance['pitch']) > pitch_threshold or 
                abs(self.current_balance['roll']) > roll_threshold)
                
    def emergency_balance(self):
        """Execute emergency balance routine"""
        # Stop movement and initiate balance recovery
        emergency_cmd = Twist()
        emergency_cmd.linear.x = 0.0
        emergency_cmd.angular.z = 0.0
        self.cmd_vel_pub.publish(emergency_cmd)
        
        # Publish balance recovery commands
        balance_msg = Float64MultiArray()
        balance_msg.data = [0.0, 0.0, 0.0, 0.0]  # balance commands
        self.balance_cmd_pub.publish(balance_msg)
        
    def generate_footsteps(self):
        """Generate footstep plan from global path"""
        # This would implement footstep planning algorithms
        # considering current position, balance, and path
        footsteps = Path()
        footsteps.header.frame_id = "map"
        footsteps.header.stamp = self.get_clock().now().to_msg()
        
        # Simplified example - in practice, implement
        # sophisticated footstep planning
        if self.global_path:
            for i, pose in enumerate(self.global_path.poses):
                if i % 5 == 0:  # Every 5th waypoint
                    footsteps.poses.append(pose)
        
        return footsteps
        
    def execute_footsteps(self, footstep_plan):
        """Execute the generated footstep plan"""
        # This would interface with humanoid's walking controller
        # to execute the planned footsteps
        pass
```

## Navigation Parameters Tuning

### Humanoid-Specific Parameters

Tuning Nav2 for humanoid robots requires special parameters:

```yaml
# Complete Nav2 configuration for humanoid robot
bt_navigator:
  ros__parameters:
    global_frame: map
    robot_base_frame: base_link
    odom_topic: /odom
    bt_loop_duration: 10
    default_server_timeout: 20
    enable_groot_monitoring: True
    groot_zmq_publisher_port: 1666
    groot_zmq_server_port: 1667
    default_nav_through_poses_bt_xml: "navigate_w_replanning_and_recovery.xml"
    default_nav_to_pose_bt_xml: "navigate_w_replanning_and_recovery.xml"
    plugin_lib_names:
      - nav2_compute_path_to_pose_action_bt_node
      - nav2_compute_path_through_poses_action_bt_node
      - nav2_smooth_path_action_bt_node
      - nav2_follow_path_action_bt_node
      - nav2_spin_action_bt_node
      - nav2_wait_action_bt_node
      - nav2_back_up_action_bt_node
      - nav2_assisted_teleop_action_bt_node
      - nav2_clear_costmap_service_bt_node
      - nav2_is_stuck_condition_bt_node
      - nav2_would_a_client_condition_bt_node
      - nav2_is_recovered_condition_bt_node
      - nav2_is_path_valid_condition_bt_node
      - nav2_reinitialize_global_localization_service_bt_node
      - nav2_rate_controller_bt_node
      - nav2_distance_controller_bt_node
      - nav2_speed_controller_bt_node
      - nav2_truncate_path_action_bt_node
      - nav2_truncate_path_local_action_bt_node
      - nav2_goal_updater_node_bt_node
      - nav2_recovery_node_bt_node
      - nav2_pipeline_sequence_bt_node
      - nav2_round_robin_node_bt_node
      - nav2_transformer_node_bt_node
      - nav2_get_costmap_node_bt_node
      - nav2_get_costmap_except_area_node_bt_node
      - nav2_get_local_plan_node_bt_node
      - nav2_get_path_to_pose_node_bt_node
      - nav2_get_path_through_poses_node_bt_node
      - nav2_get_radius_node_bt_node
      - nav2_get_valid_random_pose_node_bt_node
      - nav2_wait_at_waypoint_node_bt_node
      - nav2_is_battery_low_condition_bt_node
      - nav2_navigate_through_poses_action_bt_node
      - nav2_navigate_to_pose_action_bt_node
      - nav2_remove_passed_goals_action_bt_node
      - nav2_planner_selector_node_bt_node
      - nav2_controller_selector_node_bt_node
      - nav2_goal_checker_selector_node_bt_node
      - nav2_controller_cancel_bt_node
      - nav2_path_longer_on_approach_goal_condition_bt_node
      - nav2_is_battery_charging_condition_bt_node

# Humanoid-specific recovery behaviors
recoveries_server:
  ros__parameters:
    recovery_plugins: ["spin", "backup", "wait"]
    spin:
      plugin: "nav2_recoveries/Spin"
      smoothing_duration: 0.5  # Slower for humanoid stability
      max_rotational_vel: 0.4  # Reduced for balance
      min_rotational_vel: 0.1
      rotational_acc_lim: 0.5
```

## Integration with Balance Control Systems

### Balance Controller Interface

Humanoid navigation must integrate with balance control systems:

```python
# Integration with humanoid balance controller
from std_msgs.msg import Bool, Float64
from geometry_msgs.msg import Vector3

class BalanceControllerInterface(Node):
    def __init__(self):
        super().__init__('balance_controller_interface')
        
        # Publishers for balance system
        self.balance_state_pub = self.create_publisher(
            Bool, '/balance_ok', 10
        )
        self.com_adjustment_pub = self.create_publisher(
            Vector3, '/center_of_mass_adjustment', 10
        )
        
        # Subscribers for balance state
        self.balance_status_sub = self.create_subscription(
            Bool, '/balance_status', self.balance_status_callback, 10
        )
        
        # Navigation safety interface
        self.nav_safety_pub = self.create_publisher(
            Bool, '/navigation_safe', 10
        )
        
    def balance_status_callback(self, msg):
        """Process balance status from balance controller"""
        if not msg.data:  # Robot is unbalanced
            self.suspend_navigation()
        else:  # Robot is balanced
            self.resume_navigation()
            
    def check_navigation_feasibility(self):
        """Check if navigation is feasible given balance state"""
        # Implement logic to check if navigation is safe
        # based on current balance state
        return True
```

## Safety Considerations

### Collision Avoidance for Humanoids

Humanoid robots need extra safety measures:

- **Extended Collision Model**: Include leg swing areas
- **Dynamic Envelope**: Account for walking motion
- **Emergency Stop**: Rapid balance recovery procedures
- **Terrain Assessment**: Pre-evaluate path safety

### Emergency Procedures

```yaml
# Emergency behavior configuration
velocity_smoother:
  ros__parameters:
    smoothing_frequency: 20.0
    scale_velocities: False
    feedback: "OPEN_LOOP"
    velocity_scaling_tolerance: 1.0
    velocity_threshold: 0.0
    ramp_down_rate: 1.0  # Gentle deceleration for stability
    ramp_up_rate: 0.5    # Gentle acceleration for stability
    max_velocity: [0.3, 0.0, 0.5]  # Slower for stability
    min_velocity: [-0.1, 0.0, -0.1]
```

## Performance Optimization

### Real-time Constraints

Humanoid navigation systems must meet strict timing requirements:

- **Low Latency**: &lt;50ms response time for balance corrections
- **Deterministic Timing**: Consistent control loop timing
- **Prioritized Tasks**: Balance control takes precedence over navigation

### Computational Efficiency

Optimize for humanoid-specific constraints:

- **Path Simplification**: Reduce path complexity while maintaining safety
- **Predictive Planning**: Plan ahead to avoid last-minute corrections
- **Adaptive Resolution**: Adjust computation based on available time

## References

- ROS 2 Navigation Working Group. (2023). *Navigation 2 User Guide*. Open Source Robotics Foundation.
- ROS 2 Navigation Working Group. (2022). *Custom Controller Development Guide*. 
- Kajita, S. (2022). *Humanoid Robot Control: Basic and Advanced Techniques*. Springer.
- Siciliano, B., & Khatib, O. (2016). *Springer Handbook of Robotics*. Springer.

## Summary

Nav2 for bipedal humanoid navigation requires significant customization to account for balance, foot placement, and dynamic constraints that differ from wheeled robots. By adapting costmap layers, planning algorithms, and control strategies, we can create navigation systems that safely guide humanoid robots through complex environments while maintaining balance and stability. The integration of path planning with balance control systems ensures safe and reliable locomotion.

With this module, you now have the knowledge to implement advanced perception and navigation systems for humanoid robots using NVIDIA Isaac technologies and Nav2. The final module will cover Vision-Language-Action systems that represent the convergence of AI and robotics.