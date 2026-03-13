import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"

function DPRForm() {

  const navigate = useNavigate()
  const location = useLocation()

  const projectName = location.state?.project || ""

  const [formData, setFormData] = useState({
    project: projectName,
    date: "",
    weather: "",
    description: "",
    workers: "",
    photos: []
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePhotoUpload = (e) => {
    const newFiles = Array.from(e.target.files)

    const updatedPhotos = [...formData.photos, ...newFiles]

    if (updatedPhotos.length > 3) {
      alert("You can upload maximum 3 photos")
      return
    }

    setFormData({
      ...formData,
      photos: updatedPhotos
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.project || !formData.date || !formData.weather) {
      alert("Please fill all required fields")
      return
    }

    alert("DPR Submitted Successfully")

    console.log(formData)

    navigate("/projects")
  }

  return (

    <div style={{ padding: "30px" }}>

      <h1>Daily Progress Report</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          margin: "auto",
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}
      >

        <br />

        <label>Project</label>
        <input
          type="text"
          value={formData.project}
          readOnly
          style={{
            width: "100%",
            padding: "8px",
            background: "#f1f5f9"
          }}
        />

        <br /><br />

        <label>Date</label>
        <input
          type="date"
          name="date"
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <label>Weather</label>
        <select
          name="weather"
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        >
          <option value="">Select Weather</option>
          <option value="Sunny">Sunny</option>
          <option value="Cloudy">Cloudy</option>
          <option value="Rainy">Rainy</option>
        </select>

        <br /><br />

        <label>Work Description</label>
        <textarea
          name="description"
          rows="4"
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <label>Worker Count</label>
        <input
          type="number"
          name="workers"
          onChange={handleChange}
          style={{ width: "100%", padding: "8px" }}
        />

        <br /><br />

        <label>Upload Photos (1–3)</label>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handlePhotoUpload}
        />

        <p>{formData.photos.length} photo(s) selected</p>

        <ul>
          {formData.photos.map((photo, index) => (
            <li key={index}>{photo.name}</li>
          ))}
        </ul>

        <br />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Submit
        </button>

      </form>

    </div>

  )
}

export default DPRForm