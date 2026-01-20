import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterWorker.css";

const BACKEND_URL = "http://localhost:8081";

export default function RegisterWorker() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    workType: "",
    location: "",
    contact: "",
    availability: "",
    rating: ""
  });

  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ FormData for DTO + MultipartFile
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("workType", formData.workType);
      fd.append("location", formData.location);
      fd.append("contact", formData.contact);
      fd.append("availability", formData.availability);
      fd.append("rating", Number(formData.rating));
      fd.append("photo", photo); 

      const res = await fetch(`${BACKEND_URL}/api/workers/register`, {
        method: "POST",
        body: fd
      });

      if (!res.ok) {
        throw new Error("Worker registration failed");
      }

      alert("Worker registered successfully");
      navigate("/homepage");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="register-container">
      <h2>Register Worker</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <select
          name="workType"
          required
          value={formData.workType}
          onChange={handleChange}
        >
          <option value="">Select Work Type</option>
          <option value="Plantation">Plantation</option>
          <option value="Tractor">Tractor</option>
          <option value="Harvester">Harvester</option>
          <option value="Drone">Drone</option>
          <option value="JCB">JCB</option>
          <option value="Sprayer">Sprayer</option>
          <option value="Weeding">Weeding</option>
          <option value="Borewell">Borewell</option>
          <option value="Agrochemicals">Agrochemicals</option>
        </select>

        <input
          type="text"
          name="location"
          placeholder="Location"
          required
          value={formData.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="contact"
          placeholder="Contact"
          required
          value={formData.contact}
          onChange={handleChange}
        />

        <select
          name="availability"
          required
          value={formData.availability}
          onChange={handleChange}
        >
          <option value="">Availability</option>
          <option value="Available">Available</option>
          <option value="Not Available">Not Available</option>
        </select>

        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          min="1"
          max="5"
          required
          value={formData.rating}
          onChange={handleChange}
        />

        {/* 🔥 IMAGE UPLOAD */}
        <input
          type="file"
          accept="image/*"
          required
          onChange={(e) => setPhoto(e.target.files[0])}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
