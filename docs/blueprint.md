# **App Name**: ClearPath Navigator

## Core Features:

- Live Map: Real-time map visualization of ambulance and traffic light status, updating automatically via Firestore.
- Ambulance Simulation: Simulate ambulance movement by periodically updating its GPS coordinates in Firestore.
- Intelligent Prioritization: Automatic traffic light status adjustment within a defined geofence.
- Secure Admin Dashboard: Admin panel for managing hospitals and traffic light locations, secured with Firebase Authentication.
- Firebase Authentication: User authentication via email and password to protect admin functionalities.
- AI-Powered Route Optimization: Use tool to intelligently recommend ideal speed or lane for ambulance route, powered by generative AI to access traffic incident data for live and preemptive rerouting.

## Style Guidelines:

- Primary color: Deep sky blue (#32ADE6) for a sense of urgency and safety, inspired by emergency services.
- Background color: Very light blue (#F0F8FF), a near-white to ensure clarity and focus on critical map elements, complementing the sky blue.
- Accent color: Soft Violet (#B159D6) to draw attention to CTAs and highlights.
- Body and headline font: 'Inter' (sans-serif) for a modern, machined, objective, neutral feel; prioritizes readability and clarity on map and dashboard.
- Simple, clear icons to represent hospitals, traffic lights, and ambulances. Traffic light icons should dynamically reflect light status (red, green, normal).
- Clean, intuitive layout with map as the central element, supplemented by clear indicators and controls.
- Smooth transitions and animations for ambulance movement and traffic light state changes, enhancing real-time visualization without being distracting.