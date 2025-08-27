import { StrictMode } from 'react' // Import StrictMode for highlighting potential problems in the app
import { createRoot } from 'react-dom/client' // Import createRoot to create a root for rendering the app
import App from './App.jsx' // Import the main App component

// Create a root container for the React app in the DOM element with id 'root'
createRoot(document.getElementById('root')).render(
  // Render the App component wrapped in StrictMode to enable additional checks and warnings
  <StrictMode>
    <App />
  </StrictMode>,
)