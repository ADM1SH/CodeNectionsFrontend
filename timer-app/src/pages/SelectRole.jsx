// Import useState for managing local state in the component
import { useState } from "react"
// Import CSS for styling the SelectRole component
import "../SelectRole.css"
// Import useNavigate hook for programmatic navigation
import { useNavigate } from "react-router"

export function SelectRole() {
  // State initialization for storing the selected role
  const [role, setRole] = useState("")
  // useNavigate hook for routing to other pages
  const navigate = useNavigate()

  return (
    <div className="role-container">
      <h2>Select your role</h2>
      <div className="button-group">
        {/* Button for selecting the Leader role */}
        <button
          onClick={() => {
            // Event handler for Leader button: set role, log selection, navigate to /tinder
            setRole("Leader")
            console.log("Role selected: Leader")
            console.log("Navigating to /tinder")
            navigate("/tinder")
          }}
          className={
            `roleBtn ${role === "Leader" ? "selected" : ""}`
          }
        >
          Leader
        </button>

        {/* Button for selecting the Member role */}
        <button
          onClick={() => {
            // Event handler for Member button: set role and log selection
            setRole("Member")
            console.log("Role selected: Member")
          }}
          className={
            `roleBtn ${role === "Member" ? "selected" : ""}`
          }
        >
          Member
        </button>
      </div>
    </div>
  )
}