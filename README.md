# LureCraft AI - Custom Fishing Bait Designer

## Overview
LureCraft AI is a Proof-of-Concept (POC) web application that empowers fishing enthusiasts to design custom fishing lures. It combines an intuitive HTML5 Canvas editor with the power of Google's Gemini AI to assist in the creative process, offering color suggestions based on fishing conditions and generating marketing descriptions for created baits.

This project was built to validate the usability of a direct-to-consumer custom bait manufacturing platform.

## Key Features

### 🎨 Interactive Design Studio
*   **Canvas Editor**: Drag-and-drop interface for assembling lures.
*   **Bait-Specific Tools**: Specialized tools to draw Bodies, Tails, Fins, and Hooks using vector-like polygon logic.
*   **Freehand Brush**: Add custom patterns, stripes, or details manually.
*   **Object Manipulation**: Select, move, and layer different components.
*   **Templates**: Quick-start with pre-configured designs like "Classic Shad" or "Minnow".

### 🤖 AI-Powered Assistance (Gemini Integration)
*   **Smart Color Consultant**: Ask the AI for color palettes based on real-world conditions (e.g., "Murky river water", "Sunny day offshore"). It returns a structured palette with reasoning.
*   **Auto-Description**: Automatically generates catchy marketing copy for your saved designs based on their complexity.

### 🛍️ E-Commerce Flow
*   **Dynamic Pricing**: Costs are calculated in real-time based on the number of components used (complexity) and the selected material (Soft Plastic, Hard Plastic, Wood).
*   **Shopping Cart**: Manage quantities, update materials, and review costs.
*   **Express Checkout**: Simulated integration with modern payment providers (Apple Pay, Google Pay, Shop Pay) for a seamless checkout experience.

### 📂 Gallery & Portfolio
*   **Save & Edit**: Persist designs to local storage to revisit and edit later.
*   **Visual Gallery**: Browse your "Tackle Box" with auto-generated thumbnails of your creations.

## Tech Stack
*   **Frontend**: React 18, TypeScript
*   **Styling**: Tailwind CSS, FontAwesome
*   **AI**: Google GenAI SDK (Gemini 2.5 Flash)
*   **State Management**: React Hooks + LocalStorage persistence

## Project Structure
*   `components/CanvasEditor.tsx`: Core logic for the HTML5 canvas interaction, shape rendering, and history management.
*   `components/GeminiConsultant.tsx`: Interface for AI color suggestions.
*   `components/Cart.tsx` & `Checkout.tsx`: E-commerce transaction flow.
*   `services/geminiService.ts`: API wrapper for Google Gemini interactions (structured JSON output).
*   `types.ts` & `constants.ts`: Global type definitions and configuration (shapes, icons, colors).

## Future Roadmap
*   **3D Preview**: Extrude 2D canvas shapes into 3D models for realistic preview.
*   **User Accounts**: Cloud database integration (MongoDB) for cross-device access.
*   **Community Sharing**: Public marketplace for users to share and sell their designs.
*   **Manufacturing Integration**: Export designs directly to CAD/CNC formats for production.
