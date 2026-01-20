import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./DisplayWorkers.css";

const BACKEND_URL = "http://localhost:8081";

export default function DisplayWorkers() {
  const [workers, setWorkers] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    work_type: searchParams.get("work_type") || "",
    location: searchParams.get("location") || "",
    availability: searchParams.get("availability") || ""
  });

  useEffect(() => {
    fetchWorkers();
    // eslint-disable-next-line
  }, [searchParams]);

  const fetchWorkers = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await fetch(`${BACKEND_URL}/api/workers?${query}`);
      const data = await res.json();
      setWorkers(data);
    } catch (err) {
      console.error("Failed to fetch workers", err);
    }
  };

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    setSearchParams(filters);
  };

  return (
    <div>
      <div className="logo">
          <img src="/images/rc_logo.jpg" alt="Logo" className="logo-img" />
          RaithuConnect
        </div>

      {/* FILTER FORM */}
      <form className="filter-form" onSubmit={applyFilters}>
        <select
          name="work_type"
          value={filters.work_type}
          onChange={handleChange}
        >
          <option value="">All Work Types</option>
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

        <button type="submit">Apply Filters</button>
      </form>

      {/* DISPLAY WORKERS */}
      {Object.keys(workers).length === 0 && (
        <p style={{ textAlign: "center" }}>No workers found</p>
      )}

      {Object.entries(workers).map(([category, list]) => (
        <div key={category}>
          <h2>{category}</h2>

          <div className="worker-category">
            {list.map((worker) => (
              <div className="worker-card" key={worker.workerId}>
                <img
                  src={`${BACKEND_URL}/api/workers/image/${worker.workerId}`}
                  alt="worker"
                  className="avatar"
                  onError={(e) => {
                    e.target.src = "/avatar.png"; 
                  }}
                />

                <p className="name">{worker.name}</p>
                <p className="location">{worker.location}</p>
                <p className="availability">{worker.availability}</p>

                <p className="stars">
                  {"★".repeat(worker.rating)}
                </p>

                <a
                  href={`https://wa.me/91${worker.contact}`}
                  className="call-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>

                <a
                  href={`tel:${worker.contact}`}
                  className="call-btn"
                >
                  Call
                </a>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
