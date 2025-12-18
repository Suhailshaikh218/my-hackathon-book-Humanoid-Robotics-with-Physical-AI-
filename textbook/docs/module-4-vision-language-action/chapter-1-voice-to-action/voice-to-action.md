---
sidebar_position: 1
---

# Chapter 1: Voice-to-Action - Speech Recognition and Natural Language Processing

## Introduction

Voice-to-action systems enable humanoid robots to respond to spoken commands, representing a natural and intuitive form of human-robot interaction. This chapter explores how to implement speech recognition systems using modern tools like OpenAI's Whisper for automatic speech recognition, combined with natural language processing to convert spoken language into actionable commands for humanoid robots.

This chapter covers the complete pipeline from speech input to robot action execution, enabling robots to understand and respond to natural human voice commands.

## Speech Recognition Fundamentals

### Automatic Speech Recognition (ASR)

Automatic Speech Recognition (ASR) is the technology that converts spoken language into text. In the context of humanoid robotics, ASR enables:

- **Natural Interaction**: Humans can speak to robots naturally
- **Hands-free Operation**: No need for physical interfaces
- **Accessibility**: Supports users with limited mobility
- **Multilingual Support**: Can be adapted for different languages

### OpenAI Whisper for Robotics

OpenAI Whisper has become a popular choice for robotics applications due to its:

- **Robustness**: Works well in noisy environments
- **Multilingual Capability**: Supports multiple languages
- **Open Source**: Available for commercial use
- **Real-time Capabilities**: Can process audio streams efficiently

### ASR Pipeline Architecture

The complete speech-to-action pipeline consists of:

1. **Audio Capture**: Collect speech from microphone arrays
2. **Preprocessing**: Clean audio and enhance quality
3. **Speech Recognition**: Convert speech to text with Whisper
4. **Natural Language Understanding**: Parse meaning from text
5. **Command Generation**: Translate to robot action commands
6. **Execution**: Execute commands on the robot

## Implementing Whisper-Based ASR

### Setting up Whisper for Robotics

```python
# Example implementation of Whisper-based ASR
import rclpy
from rclpy.node import Node
from std_msgs.msg import String, Bool
from sensor_msgs.msg import AudioData
from audio_common_msgs.msg import AudioDataStamped
import whisper
import torch
import numpy as np
import pyaudio
import wave

class VoiceToActionNode(Node):
    def __init__(self):
        super().__init__('voice_to_action')
        
        # Initialize Whisper model
        # For robotics use, consider using smaller models for efficiency
        self.model = whisper.load_model("base")  # or "small" for embedded systems
        
        # Publishers
        self.text_pub = self.create_publisher(String, 'recognized_text', 10)
        self.command_pub = self.create_publisher(String, 'robot_command', 10)
        self.listening_pub = self.create_publisher(Bool, 'listening_status', 10)
        
        # Subscribers
        self.audio_sub = self.create_subscription(
            AudioDataStamped, 'audio_input', self.audio_callback, 10
        )
        
        # Parameters
        self.is_listening = True
        self.listening_timer = self.create_timer(0.1, self.update_listening_status)
        
    def audio_callback(self, msg):
        """Process incoming audio data"""
        if not self.is_listening:
            return
            
        # Convert audio data to format needed by Whisper
        audio_array = np.frombuffer(msg.audio.data, dtype=np.int16)
        audio_float = audio_array.astype(np.float32) / 32768.0  # Normalize
        
        try:
            # Transcribe audio using Whisper
            result = self.model.transcribe(audio_float)
            recognized_text = result["text"]
            
            if recognized_text.strip():  # Only publish non-empty results
                self.process_recognized_text(recognized_text)
                
        except Exception as e:
            self.get_logger().error(f'Error in speech recognition: {e}')
            
    def process_recognized_text(self, text):
        """Process recognized text and extract commands"""
        self.get_logger().info(f'Recognized: {text}')
        
        # Publish recognized text
        text_msg = String()
        text_msg.data = text
        self.text_pub.publish(text_msg)
        
        # Extract command from text
        command = self.extract_command(text)
        if command:
            cmd_msg = String()
            cmd_msg.data = command
            self.command_pub.publish(cmd_msg)
            
    def extract_command(self, text):
        """Extract robot command from recognized text"""
        # Convert to lowercase for easier processing
        text_lower = text.lower().strip()
        
        # Simple command extraction - in practice, use more sophisticated NLU
        if "move forward" in text_lower or "go forward" in text_lower:
            return "move_forward"
        elif "turn left" in text_lower:
            return "turn_left"
        elif "turn right" in text_lower:
            return "turn_right"
        elif "stop" in text_lower:
            return "stop"
        elif "come here" in text_lower:
            return "come_here"
        elif "wave" in text_lower or "waving" in text_lower:
            return "wave"
        elif "dance" in text_lower:
            return "dance"
        elif "follow me" in text_lower:
            return "follow_me"
        elif "find" in text_lower:
            # Extract object to find
            return f"find_object:{text_lower.split('find')[1].strip()}"
        elif "bring" in text_lower or "get" in text_lower:
            # Extract object to bring
            return f"get_object:{text_lower.split(' ', 1)[1].strip()}"
        else:
            # For more complex commands, implement intent classification
            return self.classify_intent(text_lower)
            
    def classify_intent(self, text):
        """Classify intent using more sophisticated NLU"""
        # In a real implementation, use intent classification models
        # This is a simplified version
        keywords = {
            "navigation": ["go to", "move to", "walk to", "navigate to"],
            "manipulation": ["pick", "grasp", "hold", "lift", "carry"],
            "social": ["hello", "hi", "greet", "introduce"],
            "information": ["what is", "tell me", "explain", "how to"]
        }
        
        for intent, keyword_list in keywords.items():
            for keyword in keyword_list:
                if keyword in text:
                    return f"{intent}_command:{text}"
        
        # If no specific command found, return as general command
        if len(text) > 3:  # Ignore very short utterances
            return f"general_command:{text}"
        
        return None
        
    def update_listening_status(self):
        """Update listening status"""
        status_msg = Bool()
        status_msg.data = self.is_listening
        self.listening_pub.publish(status_msg)
```

## Audio Processing for Robotics

### Microphone Array Processing

Humanoid robots often use microphone arrays for better speech capture:

```python
# Example microphone array processing
import numpy as np
from scipy import signal

class MicrophoneArrayProcessor:
    def __init__(self, num_mics=4, sample_rate=16000):
        self.num_mics = num_mics
        self.sample_rate = sample_rate
        self.doa_estimator = self.initialize_doa_estimator()
        
    def beamform_audio(self, multi_channel_audio):
        """Apply beamforming to enhance speech from a specific direction"""
        # Implement delay-and-sum beamforming
        # This would focus on the direction of the speaker
        enhanced_audio = self.delay_and_sum_beamforming(multi_channel_audio)
        return enhanced_audio
        
    def estimate_direction_of_arrival(self, audio_data):
        """Estimate direction of arrival of speech signal"""
        # Use techniques like MUSIC or beamforming
        doa = self.doa_estimator.estimate(audio_data)
        return doa
        
    def noise_reduction(self, audio_data):
        """Apply noise reduction to improve ASR performance"""
        # Apply spectral subtraction or other noise reduction techniques
        enhanced_audio = self.apply_spectral_subtraction(audio_data)
        return enhanced_audio
```

### Real-time Audio Streaming

```python
# Real-time audio streaming for continuous recognition
import threading
import queue

class RealTimeAudioStreamer:
    def __init__(self, node, model, chunk_size=1024):
        self.node = node
        self.model = model
        self.chunk_size = chunk_size
        self.audio_queue = queue.Queue()
        self.is_recording = False
        
        # Initialize PyAudio
        self.pyaudio = pyaudio.PyAudio()
        self.stream = None
        
    def start_streaming(self):
        """Start real-time audio streaming"""
        self.stream = self.pyaudio.open(
            format=pyaudio.paInt16,
            channels=1,
            rate=16000,
            input=True,
            frames_per_buffer=self.chunk_size,
            stream_callback=self.audio_callback
        )
        self.stream.start_stream()
        self.is_recording = True
        
    def audio_callback(self, in_data, frame_count, time_info, status):
        """Callback for real-time audio capture"""
        self.audio_queue.put(in_data)
        return (None, pyaudio.paContinue)
        
    def process_audio_stream(self):
        """Process audio stream in separate thread"""
        accumulated_audio = b""
        silence_threshold = 100  # Adjust based on your environment
        speech_duration = 0
        min_speech_duration = 2  # Require at least 0.5 seconds of speech
        
        while self.is_recording:
            try:
                audio_chunk = self.audio_queue.get(timeout=1)
                accumulated_audio += audio_chunk
                
                # Convert to numpy array for analysis
                audio_array = np.frombuffer(audio_chunk, dtype=np.int16)
                audio_level = np.mean(np.abs(audio_array))
                
                if audio_level > silence_threshold:
                    # Likely speech detected
                    speech_duration += len(audio_chunk) / 16000  # Convert to seconds
                else:
                    # Silence detected
                    if speech_duration > min_speech_duration:
                        # Process accumulated speech
                        self.process_speech(accumulated_audio)
                        accumulated_audio = b""
                        speech_duration = 0
                    elif speech_duration > 0:
                        # Still accumulating, continue
                        pass
                    else:
                        # Clear buffer if it gets too large
                        if len(accumulated_audio) > 16000 * 5:  # 5 seconds max
                            accumulated_audio = b""
            except queue.Empty:
                continue
                
    def process_speech(self, audio_data):
        """Process accumulated speech data"""
        # Convert to float32 numpy array
        audio_array = np.frombuffer(audio_data, dtype=np.int16)
        audio_float = audio_array.astype(np.float32) / 32768.0
        
        # Transcribe using Whisper
        try:
            result = self.model.transcribe(audio_float)
            if result["text"].strip():
                # Publish to ROS
                text_msg = String()
                text_msg.data = result["text"]
                self.node.text_pub.publish(text_msg)
        except Exception as e:
            self.node.get_logger().error(f'Error processing speech: {e}')
```

## Natural Language Understanding for Robotics

### Command Parsing

Transform recognized speech into robot-understandable commands:

```python
import re
from typing import Dict, List, Optional

class CommandParser:
    def __init__(self):
        # Define command patterns
        self.patterns = {
            'navigation': {
                'move_to': r'go to the (.+)|move to the (.+)|walk to the (.+)',
                'move_forward': r'move forward|go forward|step forward',
                'turn': r'turn (left|right)|rotate (left|right)',
                'approach': r'go to|move to|walk to|approach'
            },
            'manipulation': {
                'pick': r'pick up the (.+)|grasp the (.+)|take the (.+)',
                'place': r'place|put|set down',
                'handover': r'give me|hand me|bring me'
            },
            'social': {
                'greet': r'hello|hi|greetings',
                'introduce': r'introduce yourself|who are you',
                'follow': r'follow me|come with me'
            }
        }
        
    def parse_command(self, text: str) -> Dict:
        """Parse natural language command into structured format"""
        text_lower = text.lower().strip()
        
        # Check for each pattern category
        for category, commands in self.patterns.items():
            for command_type, pattern in commands.items():
                match = re.search(pattern, text_lower)
                if match:
                    return {
                        'category': category,
                        'command': command_type,
                        'parameters': match.groups(),
                        'confidence': 0.9,  # High confidence for pattern matching
                        'original_text': text
                    }
        
        # If no patterns match, use more general approach
        return self.fallback_parse(text_lower)
        
    def fallback_parse(self, text: str) -> Dict:
        """Fallback parsing for unrecognized commands"""
        # Use keyword-based parsing
        keywords = {
            'navigation': ['go', 'move', 'walk', 'navigate', 'to', 'toward'],
            'manipulation': ['pick', 'grasp', 'take', 'hold', 'bring', 'get'],
            'social': ['hello', 'hi', 'greet', 'follow', 'help', 'assist']
        }
        
        scores = {}
        for category, keyword_list in keywords.items():
            score = sum(1 for keyword in keyword_list if keyword in text)
            scores[category] = score
            
        if max(scores.values()) > 0:
            # Determine category with highest score
            category = max(scores, key=scores.get)
            return {
                'category': category,
                'command': 'general',
                'parameters': [text],
                'confidence': 0.6 * (max(scores.values()) / len(text.split())),
                'original_text': text
            }
        else:
            return {
                'category': 'unknown',
                'command': 'none',
                'parameters': [],
                'confidence': 0.0,
                'original_text': text
            }
```

## Integration with Robot Control Systems

### ROS 2 Command Execution

```python
# Integration with robot command execution
from geometry_msgs.msg import PoseStamped, Twist
from action_msgs.msg import GoalStatus
from rclpy.action import ActionClient
from geometry_msgs.msg import Point
import json

class VoiceCommandExecutor(Node):
    def __init__(self):
        super().__init__('voice_command_executor')
        
        # Subscribe to recognized commands
        self.command_sub = self.create_subscription(
            String, 'robot_command', self.command_callback, 10
        )
        
        # Publishers for robot control
        self.nav_goal_pub = self.create_publisher(
            PoseStamped, 'goal_pose', 10
        )
        self.cmd_vel_pub = self.create_publisher(
            Twist, 'cmd_vel', 10
        )
        
        # Action clients for complex behaviors
        self.nav_client = ActionClient(self, NavigateToPose, 'navigate_to_pose')
        
        # Memory for context
        self.location_memory = {}
        
    def command_callback(self, msg):
        """Process voice command and execute"""
        try:
            # Parse command from JSON or simple text
            if msg.data.startswith('{'):
                # JSON command format
                command_data = json.loads(msg.data)
            else:
                # Simple command format
                command_data = {'command': msg.data, 'parameters': []}
                
            self.execute_command(command_data)
            
        except json.JSONDecodeError:
            # Handle simple text commands
            self.handle_simple_command(msg.data)
        except Exception as e:
            self.get_logger().error(f'Error executing command: {e}')
            
    def execute_command(self, command_data):
        """Execute parsed command"""
        command = command_data['command']
        
        if command == 'move_forward':
            self.execute_move_forward()
        elif command.startswith('find_object:'):
            obj_name = command.split(':', 1)[1]
            self.execute_find_object(obj_name)
        elif command.startswith('get_object:'):
            obj_name = command.split(':', 1)[1]
            self.execute_get_object(obj_name)
        elif command.startswith('navigate_to:'):
            location = command.split(':', 1)[1]
            self.execute_navigate_to(location)
        else:
            self.get_logger().info(f'Command not yet implemented: {command}')
            
    def execute_move_forward(self):
        """Execute move forward command"""
        cmd = Twist()
        cmd.linear.x = 0.2  # Move forward at 0.2 m/s
        cmd.angular.z = 0.0
        self.cmd_vel_pub.publish(cmd)
        
        # Stop after 1 second
        timer = self.create_timer(1.0, lambda: self.stop_robot())
        
    def execute_find_object(self, obj_name):
        """Execute object finding command"""
        self.get_logger().info(f'Searching for {obj_name}')
        
        # Activate perception system
        # This would interface with object detection and localization
        search_msg = String()
        search_msg.data = obj_name
        # Publish to object detection system
        
    def stop_robot(self):
        """Stop robot movement"""
        cmd = Twist()
        cmd.linear.x = 0.0
        cmd.angular.z = 0.0
        self.cmd_vel_pub.publish(cmd)
```

## Performance Optimization

### Efficient Whisper Usage

For robotics deployment, optimize Whisper usage:

```python
class OptimizedWhisperNode(Node):
    def __init__(self):
        super().__init__('optimized_whisper')
        
        # Use smaller model for embedded systems
        self.model = whisper.load_model("tiny").to(self.get_device())
        
        # Implement caching for repeated phrases
        self.phrase_cache = {}
        self.cache_size = 100
        
        # Optimize for real-time processing
        self.processing_lock = threading.Lock()
        
    def get_device(self):
        """Use GPU if available, otherwise CPU"""
        if torch.cuda.is_available():
            return torch.device("cuda")
        else:
            return torch.device("cpu")
            
    def transcribe_with_cache(self, audio):
        """Transcribe audio with phrase caching"""
        # Create a simple hash of the audio for caching
        audio_hash = hash(audio.tobytes()[:1000])  # Hash first 1000 bytes
        
        if audio_hash in self.phrase_cache:
            return self.phrase_cache[audio_hash]
        else:
            result = self.model.transcribe(audio)
            
            # Add to cache
            if len(self.phrase_cache) < self.cache_size:
                self.phrase_cache[audio_hash] = result
            else:
                # Remove oldest entry
                oldest_key = next(iter(self.phrase_cache))
                del self.phrase_cache[oldest_key]
                self.phrase_cache[audio_hash] = result
                
            return result
```

## Context Management and Dialogue

### Maintaining Context

For natural interactions, maintain context and support follow-up commands:

```python
class ContextManager:
    def __init__(self):
        self.history = []
        self.current_context = {}
        self.max_history = 50
        
    def update_context(self, command, result):
        """Update conversation context"""
        self.history.append({
            'command': command,
            'result': result,
            'timestamp': self.get_time()
        })
        
        # Keep history to reasonable size
        if len(self.history) > self.max_history:
            self.history = self.history[-self.max_history:]
            
        # Update current context based on conversation
        self.extract_context_from_history()
        
    def extract_context_from_history(self):
        """Extract relevant context from conversation history"""
        # Example: Identify current task, objects of interest, etc.
        recent_commands = [h['command'] for h in self.history[-5:]]
        
        # Update context based on recent interactions
        for cmd in recent_commands:
            if 'find' in cmd or 'look for' in cmd:
                self.current_context['search_target'] = cmd
            elif 'go to' in cmd or 'move to' in cmd:
                self.current_context['navigation_target'] = cmd
                
    def resolve_pronouns(self, text):
        """Resolve pronouns based on context"""
        # Replace pronouns with resolved entities
        if 'it' in text and 'search_target' in self.current_context:
            resolved_text = text.replace('it', 
                self.current_context['search_target'].split()[-1])
            return resolved_text
        elif 'there' in text and 'navigation_target' in self.current_context:
            resolved_text = text.replace('there', 
                self.current_context['navigation_target'].split()[-1])
            return resolved_text
            
        return text
```

## Error Handling and Robustness

### Handling Recognition Errors

```python
class RobustVoiceToAction:
    def __init__(self):
        self.confidence_threshold = 0.7
        self.retry_count = 0
        self.max_retries = 3
        
    def handle_recognition_error(self, original_text):
        """Handle cases where recognition confidence is low"""
        if self.retry_count < self.max_retries:
            # Ask for clarification
            self.ask_for_clarification(original_text)
            self.retry_count += 1
        else:
            # Acknowledge inability to understand
            self.acknowledge_ignorance()
            self.retry_count = 0
            
    def ask_for_clarification(self, text):
        """Ask user to clarify their command"""
        # This would use text-to-speech to ask for clarification
        clarification_request = f"I didn't understand: '{text}'. Could you please repeat or rephrase?"
        self.speak(clarification_request)
        
    def speak(self, text):
        """Output text using TTS"""
        # Implement text-to-speech output
        pass
```

## References

- Radford, A., et al. (2022). *Robust Speech Recognition via Large-Scale Weak Supervision*. OpenAI.
- Hain, T., et al. (2000). *The HTK Large Vocabulary Speech Recognition System*. Cambridge University.
- Chen, G., et al. (2024). *Vision-Language-Action Models for Robotics*. arXiv preprint.

## Summary

Voice-to-action systems enable natural and intuitive human-robot interaction by converting spoken language into robot commands. By implementing Whisper-based ASR with natural language understanding, humanoid robots can respond to complex voice commands. The key components include robust audio processing, accurate speech recognition, effective command parsing, and seamless integration with robot control systems.

In the next chapter, we'll explore cognitive planning systems that translate natural language commands into sequences of robotic actions.