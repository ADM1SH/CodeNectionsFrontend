import { useState } from "react"
import '../PersonalInfo.css'
import { useNavigate } from "react-router"

export function PersonalInfo() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    aboutYou: "",
    specialisation: "",
    cgpa: "",
    linkedin: "",
    favouriteLanguage: "",
  })
  const navigate = useNavigate()

  const handleInputChange = (event) => {
    const { name, value } = event.target
    console.log("Input changed:", name, value)
    
    setFormData((previousKeyValueState) => {
      const updatedFormData = {
        ...previousKeyValueState,
        [name]: value,
      }
      console.log("Updated formData:", updatedFormData)
      return updatedFormData
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log("Form submitted with data:", formData)
    navigate("/role")
  }

  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit} className="form-box">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
        />

        <label>About You</label>
        <textarea
          name="aboutYou"
          value={formData.aboutYou}
          onChange={handleInputChange}
          rows={4}
        />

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

        <label>CGPA</label>
        <input
          type="number"
          name="cgpa"
          value={formData.cgpa}
          onChange={handleInputChange}
        />

        <label>LinkedIn Profile</label>
        <input
          type="url"
          name="linkedin"
          value={formData.linkedin}
          onChange={handleInputChange}
          placeholder="https://www.linkedin.com/in/yourprofile"
        />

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

        <button type="submit">Submit Profile</button>
      </form>
    </div>
  )
}