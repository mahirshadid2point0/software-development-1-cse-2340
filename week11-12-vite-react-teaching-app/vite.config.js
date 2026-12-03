// Import Vite's configuration helper.
import { defineConfig } from "vite";
// Import the React plugin so Vite can process JSX.
import react from "@vitejs/plugin-react";
// Import Tailwind CSS v4's Vite plugin.
import tailwindcss from "@tailwindcss/vite";

// Configure the development server and production build.
export default defineConfig({
  // Enable React JSX and Tailwind CSS processing.
  plugins: [react(), tailwindcss()],
});