// Simple entrypoint for hosting platforms (Render, etc.).
// Render tried to run `node index.js` and failed because this file didn't exist.
// Importing the ESM server file will start the app exactly as `node src/server.js` would.
import './src/server.js';
