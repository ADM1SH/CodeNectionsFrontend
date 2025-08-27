// Import necessary React hooks and CSS
import { useState } from "react"
import '../PersonalInfo.css'
import { useNavigate } from "react-router"

// PersonalInfo component: renders a form for user profile input
export function PersonalInfo() {
  // State to hold form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    aboutYou: "",
    specialisation: "",
    cgpa: "",
    linkedin: "",
    favouriteLanguage: "",
  })

  // Hook for programmatic navigation between pages
  const navigate = useNavigate()

  // Handle input changes for all form fields
  const handleInputChange = (event) => {
    const { name, value } = event.target
    console.log("Input changed:", name, value)
    
    // Update state dynamically based on input field name
    setFormData((previousKeyValueState) => {
      const updatedFormData = {
        ...previousKeyValueState,
        [name]: value,
      }
      console.log("Updated formData:", updatedFormData)
      return updatedFormData
    })
  }

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault() // Prevent default page reload
    console.log("Form submitted with data:", formData)
    navigate("/role") // Navigate to next page after submission
  }

  // JSX for rendering the form
  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit} className="form-box">
        {/* Name input */}
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
        />

        {/* Email input */}
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
        />

        {/* About You textarea */}
        <label>About You</label>
        <textarea
          name="aboutYou"
          value={formData.aboutYou}
          onChange={handleInputChange}
          rows={4}
        />

        {/* Specialisation dropdown */}
        <label>Specialisation</label>
        <select
          name="specialisation"
          value={formData.specialisation}
          onChange={handleInputChange}
        >
          <option value="">Select your specialisation</option>
          <option value="frontend">Frontend Development</option>
          <option value="backend">Backend Development</option>
          <option value="data-science">Data Science</option>
          <option value="machine-learning">Machine Learning</option>
          <option value="cybersecurity">Cybersecurity</option>
        </select>

        {/* CGPA input */}
        <label>CGPA</label>
        <input
          type="number"
          name="cgpa"
          value={formData.cgpa}
          onChange={handleInputChange}
        />

        {/* LinkedIn profile input */}
        <label>LinkedIn Profile</label>
        <input
          type="url"
          name="linkedin"
          value={formData.linkedin}
          onChange={handleInputChange}
          placeholder="https://www.linkedin.com/in/yourprofile"
        />

        {/* Favourite programming language dropdown */}
        <label>Favourite Programming Language</label>
        <select
          name="favouriteLanguage"
          value={formData.favouriteLanguage}
          onChange={handleInputChange}
        >
          <option value="">Select your favourite language</option>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="C++">C++</option>
          <option value="Java">Java</option>
          <option value="Rust">Rust</option>
          <option value="Go">Go</option>
          <option value="TypeScript">TypeScript</option>
          <option value="C#">C#</option>
          <option value="Ruby">Ruby</option>
          <option value="PHP">PHP</option>
        </select>

        {/* Submit button */}
        <button type="submit">Submit Profile</button>
      </form>
    </div>
  )
}