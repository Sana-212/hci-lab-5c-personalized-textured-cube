### Lab 5C: Interactive & Personalized Textured Cube
## Overview

In this lab, I created a standalone 3D cube using Three.js in a React environment. The cube is not just a simple shape — it is interactive and each face has its own texture, making it look more personalized and visually interesting.

The main focus of this task was to handle common 3D issues like dark faces and rendering problems, and to make the cube look smooth and professional.

## Features
# Dynamic Lighting

Instead of using fixed lights, I attached a light source to the camera (like a headlight). This ensures that whichever side of the cube is visible is always properly lit.

# Interactive Controls

I used OrbitControls with damping enabled. This makes the cube rotation feel smooth and realistic when interacting with the mouse.

# Different Texture on Each Face

Each face of the cube uses a different texture image. This was done using TextureLoader and separate materials for all six faces.

# Responsive Canvas

The canvas adjusts automatically when the window size changes, so the cube stays properly scaled and doesn’t stretch.

## Tech Stack
Frontend: React.js (useRef, useEffect)
3D Library: Three.js
Controls: OrbitControls

