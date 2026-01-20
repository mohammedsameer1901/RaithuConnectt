import React from "react";
import { Link } from "react-router-dom";
import "./Homepage.css";

const categories = [
  { name: "Plantation Workers", type: "Plantation", img: "/images/plantationworkers.jpg", desc: "Hire skilled workers for plantation activities." },
  { name: "Tractor Workers", type: "Tractor", img: "/images/tractor.avif", desc: "Find tractor drivers and equipment handlers." },
  { name: "Harvester Workers", type: "Harvester", img: "/images/harvestor.jpg", desc: "Connect with harvesters ready to assist in the field." },
  { name: "Drone Workers", type: "Drone", img: "/images/drone.jpg", desc: "Hire operators for drone-based crop spraying." },
  { name: "JCB Workers", type: "JCB", img: "/images/jcb2.jpeg", desc: "Find skilled JCB operators." },
  { name: "Sprayer Workers", type: "Sprayer", img: "/images/spray3.jpeg", desc: "Pesticide and fertilizer spraying." },
  { name: "Weeding Workers", type: "Weeding", img: "/images/weeding.jpg", desc: "Efficient field weeding services." },
  { name: "Borewell Workers", type: "Borewell", img: "/images/borewells.jpeg", desc: "Borewell digging and maintenance." },
  { name: "Agrochemicals Dealers", type: "Agrochemicals", img: "/images/agro.avif", desc: "Fertilizers and agro products." }
];

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <img src="/images/rc_logo.jpg" alt="Logo" className="logo-img" />
          RaithuConnect
        </div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        
          <li className="log"><Link to="/Logout">Logout</Link></li> 
        
        </ul>
      </nav>

    <section className="hero">
  <h1>Welcome to RaithuConnect</h1>
  <p>Connecting Farmers with the Right Agricultural Workers</p>
  <h3>Workers can Register Here!!!</h3>
  <Link to="/register-worker" className="cta-button">
    Register Worker
  </Link>
</section>

      {/* Categories */}
      <section id="categories">
        <h2>Work Categories</h2>
        <div className="category-grid">
          {categories.map((cat, i) => (
            <div className="category-card" key={i}>
              <img src={cat.img} alt={cat.name} />
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
              <Link to={`/display?work_type=${cat.type}`} className="details-btn">
                Get Details
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <p>© 2025 RaithuConnect. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;
