import { BrowserRouter as Router, Route, Routes } from 'react-router-dom' // Importing necessary components from react-router-dom for routing
import { PersonalInfo } from './pages/PersonalInfo' // Import PersonalInfo component
import { SelectRole } from './pages/SelectRole' // Import SelectRole component
import { Tinder } from './pages/Tinder' // Import Tinder component

export default function App() {
  return (
    // Main container with styling for minimum height, background color, and padding
    <main className="min-h-screen bg-background p-4">
      {/* Centered container with max width */}
      <div className="max-w-2xl mx-auto">
        {/* Router setup to enable client-side routing */}
        <Router>
          {/* Define the routes for the application */}
          <Routes>
            {/* Route for the root path rendering PersonalInfo component */}
            <Route path="/" element={<PersonalInfo />} />
            {/* Route for /role path rendering SelectRole component */}
            <Route path="/role" element={<SelectRole />} />
            {/* Route for /tinder path rendering Tinder component */}
            <Route path="/tinder" element={<Tinder />} />
          </Routes>
        </Router>
      </div>
    </main>
  )
}