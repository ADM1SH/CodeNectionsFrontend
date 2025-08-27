// Import React hooks for state and side effects
import { useState, useEffect } from "react"
// Import the CSS styling for the Tinder page
import "../Tinder.css"

export function Tinder() {
    // State variable to store the list of profiles fetched from the server
    const [profiles, setProfiles] = useState([])
    // State variable to keep track of the currently displayed profile's index
    const [currentIndex, setCurrentIndex] = useState(0)
    // State variable to control display of the "no more profiles" message
    const [showMessage, setShowMessage] = useState(false)

    // useEffect to fetch profiles from the server when the component mounts
    useEffect(() => {
        async function fetchProfiles() {
                const response = await fetch('http://localhost:3001/profiles')
                const data = await response.json()
                setProfiles(data)
        }
        fetchProfiles()
    }, [])

    // Function to handle moving to the next profile or showing a message if at the end
    const handleNext = () => {
        if (currentIndex + 1 < profiles.length) {
            setCurrentIndex((prevIndex) => prevIndex + 1)
        } else {
            setShowMessage(true)
        }
    }
    
    // Conditional rendering: Show loading message while profiles are being fetched
    if (profiles.length === 0) return <p>Loading...</p>

    // Conditional rendering: Show message when no more profiles are available
    if(showMessage) {
        return <p>No more profiles available...</p>
    }

    // JSX for displaying the current profile's details and buttons to move to next profile
    return (
        <div className="tinder-container">
        <h2>{profiles[currentIndex].name}</h2>
        <h2>{profiles[currentIndex].email}</h2>
        <p>{profiles[currentIndex].aboutYou}</p>
        <p>{profiles[currentIndex].specialisation} | CGPA: {profiles[currentIndex].cgpa}</p>
        <div>
            <button onClick={handleNext}>No ❌</button>
            <button onClick={handleNext}>Yes ✅</button>
        </div>
        </div>
    )
}

