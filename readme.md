# Interactive Drawing Application with Canvas API

## Overview

Interactive Drawing Application is a browser-based drawing tool built using React, Vite, Tailwind CSS, and the HTML5 Canvas API. The application allows users to create drawings using multiple tools, customize colors and brush sizes, save drawings locally, undo actions, clear the canvas, and export artwork as PNG images.

This project demonstrates practical usage of React Hooks, Canvas API, DOM manipulation, Local Storage, responsive UI design, and client-side state management.

---

## Features

### Drawing Tools

* Pen Tool
* Eraser Tool
* Line Tool
* Rectangle Tool
* Circle Tool

### Customization

* Color Picker
* Brush Size Slider

### Canvas Operations

* Draw using Mouse and Touch Events
* Undo Last Action
* Clear Canvas

### Storage Features

* Save Drawings to Local Storage
* Load Saved Drawings from Gallery
* Persistent Drawings Across Sessions

### Export

* Export Canvas as PNG Image

### Responsive Design

* Works across Desktop and Mobile Devices
* Canvas Resizes Dynamically

---

## Technologies Used

### Frontend

* React
* Vite
* JavaScript (ES6+)
* HTML5 Canvas API
* Tailwind CSS

### React Hooks

* useState
* useEffect
* useRef

### Browser APIs

* Canvas API
* Local Storage API

---

## Project Structure

```text
src/
│
├── components/
│   ├── Canvas.jsx
│   ├── Toolbar.jsx
│   ├── Gallery.jsx
│   ├── ToolButton.jsx
│   └── ColorPicker.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd interactive-drawing-app
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Application will run at:

```text
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

Preview Production Build:

```bash
npm run preview
```

---

## Core Functionalities

### Canvas Drawing

The application uses the HTML5 Canvas API for rendering drawings. Mouse and touch events are used to capture user input and draw directly on the canvas.

### Tool Management

Users can switch between:

* Pen
* Eraser
* Line
* Rectangle
* Circle

### Undo Functionality

Canvas states are stored after each completed drawing action. Clicking Undo restores the previous canvas state.

### Local Storage

Drawings are saved as Base64 image data using:

```javascript
canvas.toDataURL()
```

Stored drawings are displayed inside a gallery and can be reloaded onto the canvas.

### Export PNG

Users can export their drawings as PNG files using a dynamically generated download link.

---

## Testing Requirements Implemented

### Canvas

```html
<canvas data-testid="drawing-canvas"></canvas>
```

### Tool Buttons

```html
data-testid="tool-pen"
data-testid="tool-eraser"
data-testid="tool-line"
data-testid="tool-rectangle"
```

### Controls

```html
data-testid="color-picker"
data-testid="brush-size-slider"
```

### Action Buttons

```html
data-testid="clear-canvas-button"
data-testid="undo-button"
data-testid="save-storage-button"
data-testid="export-png-button"
```

### Gallery

```html
data-testid="gallery-container"
data-testid="gallery-item-0"
```

### Canvas Export Function

```javascript
window.getCanvasDataURL()
```

Returns:

```javascript
data:image/png;base64,...
```

---

## Learning Outcomes

Through this project I gained hands-on experience with:

* HTML5 Canvas API
* React Hooks
* DOM Manipulation
* Event Handling
* State Management
* Local Storage
* Responsive UI Development
* Exporting Files in Browser
* Interactive Web Application Development

---

## Future Improvements

* Redo Functionality
* Multiple Layers Support
* Shape Editing
* Cloud Storage Integration
* User Authentication
* Real-Time Collaborative Drawing
* Dark Mode Support

---

## Author

Tanoo sree

B.Tech Computer Science and Engineering

React & Full Stack Development Enthusiast
