---
sidebar_position: 3
---

# Chapter 3: Modeling Humanoids with URDF

## Introduction

Unified Robot Description Format (URDF) serves as the digital blueprint for humanoid robots, defining their physical structure, kinematic relationships, and sensing capabilities. In the context of Physical AI and humanoid robotics, URDF forms the crucial link between abstract robot concepts and their concrete embodiment in simulation and real-world deployment.

This chapter explores URDF's role in representing humanoid robots, covering the essential elements needed to create accurate models that enable effective control, simulation, and perception.

## Purpose of URDF in Humanoid Robotics

URDF bridges the gap between robotic algorithms and physical reality by providing a standardized way to describe robot morphology. For humanoid robots specifically, URDF models serve several critical functions:

### Kinematic Definition
Humanoid robots possess complex kinematic structures with multiple limbs and degrees of freedom. URDF explicitly defines:
- Joint configurations and limits
- Link dimensions and masses
- Coordinate frame relationships
- Forward and inverse kinematics constraints

### Simulation Preparation
Before deploying humanoid robots in the real world, extensive testing occurs in simulation environments like Gazebo or Isaac. Accurate URDF models are essential for:
- Physics-based simulation
- Collision detection
- Sensor modeling
- Environmental interaction

### Visualization and Debugging
URDF models provide visual representations that aid in:
- Understanding robot structure and configuration
- Debugging kinematic issues
- Planning complex motions
- Communicating robot capabilities

## Core Elements of URDF

URDF documents are XML-based and composed of several fundamental elements that define robot structure:

### Links
Links represent rigid bodies in the robot structure - essentially any part that maintains its shape during motion. For humanoid robots, common links include:
- Torso/trunk
- Head
- Upper arms (shoulders)
- Lower arms (forearms)
- Hands
- Upper legs (thighs)
- Lower legs (calves)
- Feet

Each link contains information about:
- Physical properties (mass, inertia, center of mass)
- Visual representation (shape, material, texture)
- Collision properties (collision mesh or primitive shapes)

Example of a link definition for a humanoid leg segment:

```xml
<link name="left_thigh">
  <inertial>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <mass value="2.5"/>
    <inertia ixx="0.05" ixy="0" ixz="0" iyy="0.05" iyz="0" izz="0.005"/>
  </inertial>
  
  <visual>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <geometry>
      <mesh filename="package://humanoid_description/meshes/left_thigh.dae"/>
    </geometry>
    <material name="gray">
      <color rgba="0.5 0.5 0.5 1.0"/>
    </material>
  </visual>
  
  <collision>
    <origin xyz="0 0 -0.2" rpy="0 0 0"/>
    <geometry>
      <cylinder length="0.4" radius="0.05"/>
    </geometry>
  </collision>
</link>
```

### Joints
Joints define the connections between links and specify how they can move relative to each other. Humanoid robots typically use several joint types:

- **Revolute**: Rotational joint with limited range (human elbow, knee)
- **Continuous**: Rotational joint with unlimited range
- **Prismatic**: Linear sliding joint (rarely used in humanoids)
- **Fixed**: Rigid connection (for attaching sensors or accessories)

Joint definitions specify:
- Parent and child links
- Joint type
- Axis of rotation/translation
- Limits (for revolute joints)
- Dynamics properties (effort, velocity limits)

Example of a humanoid hip joint:

```xml
<joint name="left_hip_yaw" type="revolute">
  <parent link="torso"/>
  <child link="left_thigh"/>
  <origin xyz="0.0 -0.15 -0.1" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>
  <limit lower="-1.57" upper="1.57" effort="100" velocity="3.0"/>
  <dynamics damping="1.0" friction="0.1"/>
</joint>
```

### Coordinate Frames
URDF establishes a tree structure of coordinate frames, with one link designated as the root. Each joint defines a transformation from its parent frame to its child frame. This hierarchy is crucial for:
- Kinematic computations
- Sensor data interpretation
- Motion planning
- Visualization

## Anatomy of a Humanoid Robot Model

Humanoid robots follow the general structure of the human body, which translates to specific patterns in URDF:

### Torso and Head
The torso serves as the central hub, with the head typically connected via a neck joint:

```xml
<!-- Base structure -->
<link name="base_link">
  <!-- Often the origin of the robot coordinate system -->
</link>

<joint name="torso_fixed_joint" type="fixed">
  <parent link="base_link"/>
  <child link="torso"/>
  <origin xyz="0 0 0.1" rpy="0 0 0"/>
</joint>

<link name="torso">
  <!-- Torso properties -->
</link>

<joint name="neck_joint" type="revolute">
  <parent link="torso"/>
  <child link="head"/>
  <origin xyz="0 0 0.4" rpy="0 0 0"/>
  <axis xyz="0 1 0"/>
  <limit lower="-0.5" upper="0.5" effort="10" velocity="2.0"/>
</joint>

<link name="head">
  <!-- Head with cameras or LiDAR -->
</link>
```

### Arms and Manipulation
Humanoid arms follow a shoulder-elbow-wrist pattern with multiple degrees of freedom:

```xml
<!-- Left arm example -->
<joint name="left_shoulder_pitch" type="revolute">
  <parent link="torso"/>
  <child link="left_upper_arm"/>
  <origin xyz="0.0 0.15 0.4" rpy="0 0 0"/>
  <axis xyz="1 0 0"/>
  <limit lower="-2.0" upper="2.0" effort="50" velocity="3.0"/>
</joint>

<link name="left_upper_arm">
  <!-- Properties of upper arm -->
</link>

<joint name="left_elbow" type="revolute">
  <parent link="left_upper_arm"/>
  <child link="left_forearm"/>
  <origin xyz="0 0 -0.3" rpy="0 0 0"/>
  <axis xyz="1 0 0"/>
  <limit lower="-0.1" upper="3.0" effort="40" velocity="3.0"/>
</joint>

<link name="left_forearm">
  <!-- Properties of forearm -->
</link>
```

### Legs and Locomotion
Legs typically consist of hip-thigh-knee-calf-ankle-foot segments:

```xml
<!-- Right leg example -->
<joint name="right_hip_roll" type="revolute">
  <parent link="torso"/>
  <child link="right_pelvis"/>
  <origin xyz="0.0 -0.1 0.0" rpy="0 0 0"/>
  <axis xyz="1 0 0"/>
  <limit lower="-0.5" upper="0.5" effort="100" velocity="3.0"/>
</joint>

<link name="right_pelvis">
  <!-- Pelvis link -->
</link>

<joint name="right_knee" type="revolute">
  <parent link="right_thigh"/>
  <child link="right_shin"/>
  <origin xyz="0 0 -0.4" rpy="0 0 0"/>
  <axis xyz="1 0 0"/>
  <limit lower="-2.5" upper="0.5" effort="150" velocity="3.0"/>
</joint>
```

## Defining Sensors and Actuators

Modern humanoid robots incorporate various sensors and actuators that must be properly represented in URDF:

### Vision Systems
Cameras and depth sensors are defined as additional links connected to the head or other parts:

```xml
<link name="camera_link">
  <inertial>
    <mass value="0.1"/>
    <origin xyz="0 0 0"/>
    <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.001"/>
  </inertial>
  
  <visual>
    <geometry>
      <box size="0.02 0.05 0.02"/>
    </geometry>
  </visual>
</link>

<joint name="camera_joint" type="fixed">
  <parent link="head"/>
  <child link="camera_link"/>
  <origin xyz="0.05 0 0.05" rpy="0 0 0"/>
</joint>
```

### Inertial Measurement Units (IMUs)
Critical for balance and orientation:

```xml
<link name="imu_link">
  <inertial>
    <mass value="0.01"/>
    <inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/>
  </inertial>
</link>

<joint name="imu_joint" type="fixed">
  <parent link="torso"/>
  <child link="imu_link"/>
  <origin xyz="0 0 0.2" rpy="0 0 0"/>
</joint>
```

### Force/Torque Sensors
Often located in feet and hands for interaction detection:

```xml
<link name="left_foot_sensor">
  <inertial>
    <mass value="0.05"/>
    <inertia ixx="0.00001" ixy="0" ixz="0" iyy="0.00001" iyz="0" izz="0.00001"/>
  </inertial>
</link>

<joint name="left_foot_sensor_joint" type="fixed">
  <parent link="left_foot"/>
  <child link="left_foot_sensor"/>
  <origin xyz="0 0 -0.05" rpy="0 0 0"/>
</joint>
```

## URDF Best Practices for Humanoid Robots

### Accuracy and Validation
- Use realistic mass and inertia values based on actual hardware
- Verify kinematic chains match intended design
- Validate collision properties for simulation stability
- Ensure consistent units (typically metric system)

### Modular Design
Structure URDF files to facilitate reuse and maintenance:
- Separate main model from sensor/actuator definitions
- Use xacro macros for repeated elements (symmetric limbs)
- Define materials in separate files

### Performance Optimization
- Simplify collision geometries when possible
- Use primitive shapes instead of complex meshes for collision detection
- Minimize the number of joints and links when kinematically equivalent designs exist

### Sim-to-Real Transfer
- Include realistic joint limits and dynamics
- Account for mechanical play and flexibility in models
- Document any simplifications made for simulation purposes

## Preparing Models for Simulation Environments

### Gazebo-Specific Considerations
Gazebo simulation requires additional elements in URDF:

```xml
<gazebo reference="left_elbow">
  <mu1>0.2</mu1>
  <mu2>0.2</mu2>
  <kp>1000000.0</kp>
  <kd>100.0</kd>
</gazebo>
```

### Isaac Sim Requirements
NVIDIA Isaac Sim may require specific extensions or plugins:

```xml
<gazebo>
  <plugin name="ft_sensor" filename="libgazebo_ros_ft_sensor.so">
    <update_rate>100</update_rate>
    <topic_name>left_foot/force_torque</topic_name>
    <frame_name>left_foot_sensor</frame_name>
  </plugin>
</gazebo>
```

## Example: Complete Minimal Humanoid

Here's an example of a minimal humanoid URDF that includes the essential components:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid" xmlns:xacro="http://www.ros.org/wiki/xacro">

  <!-- Base link -->
  <link name="base_link">
    <inertial>
      <mass value="1.0"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <!-- Torso -->
  <joint name="base_to_torso" type="fixed">
    <parent link="base_link"/>
    <child link="torso"/>
    <origin xyz="0 0 0.3" rpy="0 0 0"/>
  </joint>

  <link name="torso">
    <inertial>
      <mass value="10.0"/>
      <origin xyz="0 0 0.3"/>
      <inertia ixx="0.5" ixy="0" ixz="0" iyy="0.5" iyz="0" izz="0.2"/>
    </inertial>
    <visual>
      <origin xyz="0 0 0.3"/>
      <geometry>
        <cylinder length="0.6" radius="0.15"/>
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.3"/>
      <geometry>
        <cylinder length="0.6" radius="0.15"/>
      </geometry>
    </collision>
  </link>

  <!-- Head -->
  <joint name="neck_joint" type="revolute">
    <parent link="torso"/>
    <child link="head"/>
    <origin xyz="0 0 0.6" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="10" velocity="2.0"/>
  </joint>

  <link name="head">
    <inertial>
      <mass value="2.0"/>
      <origin xyz="0 0 0.1"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.02"/>
    </inertial>
    <visual>
      <origin xyz="0 0 0.1"/>
      <geometry>
        <sphere radius="0.15"/>
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.1"/>
      <geometry>
        <sphere radius="0.15"/>
      </geometry>
    </collision>
  </link>

  <!-- Left arm -->
  <joint name="left_shoulder" type="revolute">
    <parent link="torso"/>
    <child link="left_upper_arm"/>
    <origin xyz="0 0.15 0.4" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="3.0"/>
  </joint>

  <link name="left_upper_arm">
    <inertial>
      <mass value="2.0"/>
      <origin xyz="0 0 -0.15"/>
      <inertia ixx="0.05" ixy="0" ixz="0" iyy="0.05" iyz="0" izz="0.005"/>
    </inertial>
    <visual>
      <origin xyz="0 0 -0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 -0.15"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
  </link>

  <!-- Similar definitions for remaining limbs... -->

</robot>
```

## References

Corke, P. (2017). *Robotics, Vision and Control: Fundamental Algorithms In MATLAB*. Springer.

URDF Documentation. (2023). *Unified Robot Description Format*. Retrieved from http://wiki.ros.org/urdf

## Summary

URDF provides the essential foundation for representing humanoid robots in both simulation and real-world applications. By properly defining links, joints, sensors, and coordinate frames, developers create accurate digital twins of their robots that enable effective control, planning, and perception.

Understanding URDF is crucial for successful humanoid robotics development as it directly impacts how well AI agents designed with ROS 2 can interact with the robot's physical form. Well-designed URDF models enable seamless transition from simulation to real hardware, accelerating development cycles and reducing risks during deployment.

With the fundamentals of ROS 2 architecture, Python-based AI agents, and URDF modeling covered, we now have the conceptual foundation to advance to simulation and deployment phases of humanoid robot development.