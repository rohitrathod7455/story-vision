# **App Name**: StoryVision AI

## Core Features:

- Image Upload and Display: Allows users to upload an image via a drag-and-drop interface and displays the uploaded image.
- AI Object Detection: Uses the Google Gemini API to detect objects present in the uploaded image, listing the key objects.
- Genre Selection: Enables users to select a specific genre or vibe for the generated story (e.g., Horror, Fairy Tale).
- AI Story Generation: Leverages the Google Gemini API, using the list of objects detected and the selected genre to generate a short story.
- Story Display: Displays the generated story in an engaging, card-like UI component with framer motion.
- Detected Object Tags: Shows the detected objects as tags/chips before presenting the story.
- AI Processing indicator: Shows an animation to make it clear that AI is processing and analyzing data.  This makes use of a 'tool' in order to incorporate the selected objects effectively in the generated output.

## Style Guidelines:

- Primary color: Deep Indigo (#4B0082), evoking creativity and mystery.
- Background color: Dark gray (#222222) to complement a dark mode aesthetic.
- Accent color: Electric Purple (#8F00FF) for highlights, buttons, and interactive elements.
- Body and headline font: 'Inter', a grotesque-style sans-serif with a modern, machined look, suitable for both headlines and body text
- Use minimalist line icons for UI elements to match the modern style.
- Implement smooth transitions and loading animations using Framer Motion.
- Design a card-based layout for displaying images, object tags, and stories, enhancing readability and aesthetics.