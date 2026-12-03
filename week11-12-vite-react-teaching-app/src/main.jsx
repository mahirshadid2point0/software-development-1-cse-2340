// Import StrictMode to help identify common problems during development.
import { StrictMode } from "react";
// Import createRoot to connect React to the HTML page.
import { createRoot } from "react-dom/client";
// Import the main application component.
import App from "./App.jsx";
// Import Tailwind CSS and global styles.
import "./index.css";

// Find the root div from index.html.
const rootElement = document.getElementById("root");

// Create the React root and render the application.
createRoot(rootElement).render(
  <StrictMode>
    {/* App contains the complete routed teaching application. */}
    <App />
  </StrictMode>
);