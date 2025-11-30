# Architecture Overview

## Project Structure

The project follows a standard React + Vite structure:

- **`src/`**: Source code
  - **`components/`**: React components (UI building blocks)
    - `PartSelection.tsx`: Handles the logic and UI for selecting PC parts.
    - `Visualizer.tsx`: Visual representation of the selected build.
  - **`data/`**: Static data files
    - `parts.ts`: Contains the catalog of PC parts (CPUs, GPUs, etc.).
  - **`store/`**: State management (if applicable, or local state)
  - **`utils/`**: Helper functions
  - **`App.tsx`**: Main application component.
  - **`main.tsx`**: Entry point.

## Key Components

### PartSelection
This component allows users to browse through different categories of PC parts. It handles user interactions for adding or removing parts from the current build.

### Visualizer
The Visualizer component takes the current state of the build and renders a visual representation. It updates in real-time as the user modifies their selection.

## Data Flow

1. **Part Data**: Loaded from `src/data/parts.ts`.
2. **State**: The application state (current build) is managed in `App.tsx` (or a dedicated store) and passed down to `PartSelection` and `Visualizer`.
3. **User Action**: User selects a part in `PartSelection`.
4. **Update**: State is updated.
5. **Render**: `Visualizer` re-renders to show the new part.
