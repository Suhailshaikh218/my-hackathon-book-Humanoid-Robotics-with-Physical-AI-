---
sidebar_position: 2
---

# Chapter 2: Python Agents & Robot Control using rclpy

## Introduction

Python has emerged as the dominant language for artificial intelligence development, powering everything from machine learning models to complex decision-making systems (Van Rossum, 2018). In the context of humanoid robotics, Python-based agents serve as the intelligent components that bridge high-level AI algorithms with low-level robot control through ROS 2's Python client library, rclpy (ROS 2 Documentation, 2023).

This chapter explores how Python agents leverage rclpy to participate in the robot's nervous system, transforming abstract intentions into concrete physical actions.

## The Role of Python Agents in Robotic Intelligence

Python's prominence in AI stems from its rich ecosystem of libraries for machine learning, computer vision, natural language processing, and scientific computing. In humanoid robotics, these capabilities translate to:

### Perception and Understanding
Python agents excel at processing sensory data to understand the robot's environment (Russell & Norvig, 2020):
- Image recognition and scene understanding
- Speech processing and natural language comprehension
- Sensor fusion and state estimation
- Object detection and tracking

### Decision Making and Planning
Higher-level cognitive functions typically run in Python agents:
- Task planning and scheduling
- Path planning and navigation
- Behavioral selection and state management
- Learning from experience and adaptation

### Human-Robot Interaction
Python's natural language and multimedia libraries enable sophisticated interaction:
- Conversational interfaces
- Emotional expression and recognition
- Gesture interpretation
- Social behavior modeling

## Introduction to rclpy

rclpy is the Python client library for ROS 2, providing a Pythonic interface to the ROS 2 middleware. It allows Python developers to create ROS 2 nodes that can communicate with other nodes written in any supported language (C++, Rust, etc.) (ROS 2 Development Team, 2021).

### Basic Node Structure

A typical Python agent using rclpy follows this structure:

```python
import rclpy
from rclpy.node import Node

class RobotAgent(Node):
    def __init__(self):
        super().__init__('robot_agent')
        # Initialize publishers, subscribers, services, etc.

    def main_logic(self):
        # Implement your agent's behavior
        pass

def main(args=None):
    rclpy.init(args=args)
    agent = RobotAgent()
    try:
        rclpy.spin(agent)
    except KeyboardInterrupt:
        pass
    finally:
        agent.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Key Concepts in rclpy
- **Node**: The fundamental execution unit in ROS 2
- **Executor**: Manages callbacks for subscriptions, services, and timers
- **Context**: Encapsulates the ROS 2 client library state
- **QoS**: Quality of Service policies for communication reliability

## Publishing and Subscribing to Topics

Communication between nodes occurs primarily through topic-based publishing and subscribing, following the publish-subscribe pattern discussed in Chapter 1 (ROS 2 Documentation, 2023).

### Publishing Messages

Python agents publish information to topics for other nodes to consume:

```python
from std_msgs.msg import String
from geometry_msgs.msg import Twist
from sensor_msgs.msg import JointState

class MovementPlanner(Node):
    def __init__(self):
        super().__init__('movement_planner')

        # Create publisher for velocity commands
        self.cmd_vel_publisher = self.create_publisher(
            Twist,
            '/cmd_vel',
            10  # queue size
        )

        # Create publisher for joint angle commands
        self.joint_cmd_publisher = self.create_publisher(
            JointState,
            '/joint_commands',
            10
        )

    def send_velocity_command(self, linear_x, angular_z):
        """Send velocity commands to the base controller"""
        msg = Twist()
        msg.linear.x = linear_x
        msg.angular.z = angular_z

        self.cmd_vel_publisher.publish(msg)
        self.get_logger().info(f'Velocity command: linear={linear_x}, angular={angular_z}')
```

### Subscribing to Topics

Agents also subscribe to topics to receive information from other nodes:

```python
from sensor_msgs.msg import LaserScan
from nav_msgs.msg import Odometry
from std_msgs.msg import Bool

class NavigationAgent(Node):
    def __init__(self):
        super().__init__('navigation_agent')

        # Subscribe to laser scan data
        self.scan_subscription = self.create_subscription(
            LaserScan,
            '/scan',
            self.scan_callback,
            10
        )

        # Subscribe to odometry data
        self.odom_subscription = self.create_subscription(
            Odometry,
            '/odom',
            self.odom_callback,
            10
        )

        # Track robot state
        self.current_pose = None
        self.obstacle_detected = False

    def scan_callback(self, msg):
        """Process laser scan data to detect obstacles"""
        min_distance = min(msg.ranges)
        self.obstacle_detected = min_distance < 0.5  # 0.5 meters threshold

        if self.obstacle_detected:
            self.get_logger().warn('Obstacle detected! Minimum distance: {:.2f}'.format(min_distance))

    def odom_callback(self, msg):
        """Update robot's current pose"""
        self.current_pose = msg.pose.pose
```

## Service Calls for Robot Behaviors

While topics handle streaming data, services provide request-response communication for specific actions (ROS 2 Documentation, 2023):

```python
from std_srvs.srv import Trigger
from rcl_interfaces.srv import SetParameters
import rclpy

class BehaviorManager(Node):
    def __init__(self):
        super().__init__('behavior_manager')

        # Create service clients
        self.calibrate_service = self.create_client(
            Trigger,
            '/calibrate_sensors'
        )

        self.emergency_stop_service = self.create_client(
            Trigger,
            '/emergency_stop'
        )

        # Wait for services to be available
        while not self.calibrate_service.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Calibration service not available, waiting...')

    def calibrate_robot(self):
        """Call the calibration service"""
        future = self.calibrate_service.call_async(Trigger.Request())

        # Process response asynchronously
        rclpy.spin_until_future_complete(self, future)

        if future.result().success:
            self.get_logger().info('Robot calibrated successfully')
        else:
            self.get_logger().error('Calibration failed: ' + future.result().message)

    def emergency_stop(self):
        """Trigger emergency stop"""
        future = self.emergency_stop_service.call_async(Trigger.Request())
        rclpy.spin_until_future_complete(self, future)
```

## Practical Example: Simple AI Agent

Let's consider a practical example of a Python-based AI agent that implements reactive obstacle avoidance:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist
from std_msgs.msg import String

class ObstacleAvoidanceAgent(Node):
    def __init__(self):
        super().__init__('obstacle_avoidance_agent')

        # Subscribe to laser scanner
        self.scan_subscriber = self.create_subscription(
            LaserScan,
            '/scan',
            self.scan_callback,
            10
        )

        # Publish velocity commands
        self.cmd_vel_publisher = self.create_publisher(
            Twist,
            '/cmd_vel',
            10
        )

        # Publisher for status updates
        self.status_publisher = self.create_publisher(
            String,
            '/agent_status',
            10
        )

        # Configuration parameters
        self.safe_distance = 0.5  # meters
        self.forward_speed = 0.2  # m/s
        self.rotation_speed = 0.5  # rad/s

        self.closest_distance = float('inf')
        self.robot_state = 'FORWARD'  # FORWARD, TURNING

    def scan_callback(self, scan_msg):
        """Process laser scan data to determine robot navigation"""
        # Find minimum distance in front of robot
        num_readings = len(scan_msg.ranges)
        front_index = num_readings // 2  # Assuming front is center of scan
        front_range = scan_msg.ranges[front_index]

        # Determine robot behavior based on distance
        if front_range < self.safe_distance:
            # Too close to obstacle - turn
            self.robot_state = 'TURNING'
            self.send_rotation_command()
        else:
            # Clear path - move forward
            self.robot_state = 'FORWARD'
            self.send_forward_command()

        # Publish status
        status_msg = String()
        status_msg.data = f'State: {self.robot_state}, Distance: {front_range:.2f}'
        self.status_publisher.publish(status_msg)

    def send_forward_command(self):
        """Send forward movement command"""
        cmd = Twist()
        cmd.linear.x = self.forward_speed
        cmd.angular.z = 0.0
        self.cmd_vel_publisher.publish(cmd)

    def send_rotation_command(self):
        """Send rotation command to turn away from obstacle"""
        cmd = Twist()
        cmd.linear.x = 0.0
        cmd.angular.z = self.rotation_speed
        self.cmd_vel_publisher.publish(cmd)

def main(args=None):
    rclpy.init(args=args)
    agent = ObstacleAvoidanceAgent()

    try:
        rclpy.spin(agent)
    except KeyboardInterrupt:
        agent.get_logger().info('Shutting down obstacle avoidance agent')
    finally:
        agent.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Integrating AI Logic with ROS Controllers

The power of Python agents lies in combining sophisticated AI algorithms with ROS 2's hardware abstraction (Thrun et al., 2005):

### Planning Integration

Python agents can implement complex planning algorithms and interface with ROS controllers:

```python
import numpy as np
from rclpy.qos import QoSProfile, ReliabilityPolicy
from builtin_interfaces.msg import Duration

class PlanningAgent(Node):
    def __init__(self):
        super().__init__('planning_agent')

        # Action client for sending navigation goals
        self.nav_action_client = ActionClient(
            self,
            NavigateToPose,
            'navigate_to_pose'
        )

        # Publisher for visualization markers
        self.marker_publisher = self.create_publisher(
            MarkerArray,
            '/planning_markers',
            QoSProfile(depth=10, reliability=ReliabilityPolicy.RELIABLE)
        )

    def plan_and_execute(self, goal_position):
        """Plan path and execute navigation"""
        # Use AI planning algorithm (e.g., A*, RRT, etc.)
        path = self.compute_path(goal_position)

        # Convert plan to ROS action goals
        goal_msg = NavigateToPose.Goal()
        goal_msg.pose.header.frame_id = 'map'
        goal_msg.pose.pose = self.path_to_pose(path[-1])

        # Send goal to navigation system
        self.nav_action_client.send_goal_async(goal_msg)
```

### Machine Learning Integration

Python's ML libraries integrate seamlessly with ROS 2 (Goodfellow et al., 2016):

```python
import tensorflow as tf
from sensor_msgs.msg import Image
from cv_bridge import CvBridge

class VisionAgent(Node):
    def __init__(self):
        super().__init__('vision_agent')

        self.cv_bridge = CvBridge()

        # Load pre-trained model
        self.model = tf.keras.models.load_model('/path/to/object_detection_model')

        # Subscribe to camera
        self.image_subscriber = self.create_subscription(
            Image,
            '/camera/image_raw',
            self.image_callback,
            10
        )

    def image_callback(self, img_msg):
        """Process image using ML model"""
        cv_image = self.cv_bridge.imgmsg_to_cv2(img_msg, 'bgr8')

        # Run inference
        predictions = self.model.predict(np.expand_dims(cv_image, axis=0))

        # Extract relevant information
        objects_detected = self.parse_predictions(predictions)

        # Publish results to other nodes
        self.publish_detections(objects_detected)
```

## Best Practices for Python Agents

### Error Handling and Robustness
- Use try-catch blocks for network/service communications
- Implement timeout mechanisms for service calls
- Handle message validation to prevent crashes from malformed data

### Resource Management
- Properly clean up nodes and shutdown rclpy
- Use appropriate queue sizes for publishers/subscribers
- Monitor memory usage in long-running agents

### Threading Considerations
- Avoid blocking operations in callbacks
- Use async/await patterns for long-running operations
- Understand ROS 2's threading model and executor behavior

## References

Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press.

ROS 2 Development Team. (2021). *ROS 2 Design Document: Client Library Design*. Retrieved from https://design.ros2.org/

ROS 2 Documentation. (2023). *ROS 2 Documentation: Client Libraries*. Retrieved from https://docs.ros.org/en/humble/How-To-Guides/Using-Robot-Libraries.html

Russell, S., & Norvig, P. (2020). *Artificial Intelligence: A Modern Approach* (4th ed.). Pearson.

Thrun, S., Burgard, W., & Fox, D. (2005). *Probabilistic Robotics*. MIT Press.

Van Rossum, G. (2018). *Python Tutorial*. Python Software Foundation. Retrieved from https://docs.python.org/

## Summary

Python agents using rclpy form the intelligent heart of humanoid robot systems, bridging the gap between sophisticated AI algorithms and physical robot control. Through publishers, subscribers, and services, these agents participate in the robot's nervous system, transforming abstract goals into concrete actions while processing complex sensor information.

The combination of Python's rich AI ecosystem with ROS 2's distributed architecture enables the development of capable humanoid robots that can perceive, reason, and act in complex environments. In the next chapter, we'll explore how these agents interact with robot models defined in URDF.