import React from "react";

const About = () => {
  return (
    <div style={styles.body}>
      <header>
        <h1 style={styles.title}>About RaithuConnect</h1>
      </header>

      <section style={styles.aboutSection}>
        <p>
          <strong>RaithuConnect</strong> is a community-driven platform created to
          empower farmers by connecting them directly with skilled agricultural
          workers and essential services.
        </p>

        <h2 style={styles.subTitle}>🌾 Our Mission</h2>
        <p>
          Our mission is to simplify the way farmers access labor, equipment, and
          agri-services. Whether it’s a tractor driver, plantation worker, or
          even a drone spraying expert – we aim to bring help closer to every
          farmer's field.
        </p>

        <h2 style={styles.subTitle}>💡 What We Offer</h2>
        <ul>
          <li>Search and filter workers by type, location, and availability.</li>
          <li>Contact workers instantly via WhatsApp or call.</li>
          <li>Register agricultural workers and dealers easily.</li>
          <li>Bridge the gap between rural workforce and demand.</li>
        </ul>

        <h2 style={styles.subTitle}>👨‍🌾 Who is it for?</h2>
        <p>This platform is built for:</p>
        <ul>
          <li>Farmers looking for labor or services</li>
          <li>Agricultural workers seeking job opportunities</li>
          <li>Dealers providing agri-equipment or agrochemicals</li>
        </ul>

        <h2 style={styles.subTitle}>📍 Local. Simple. Effective.</h2>
        <p>
          We’re committed to supporting rural communities by making agricultural
          hiring smart, accessible, and localized.
        </p>

        <p style={{ marginTop: "20px" }}>
          <em>
            Thank you for being part of RaithuConnect – together, we grow
            stronger.
          </em>
        </p>
      </section>
    </div>
  );
};

const styles = {
  body: {
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#f4f4f4",
    padding: "40px",
    maxWidth: "800px",
    margin: "auto",
  },
  title: {
    color: "#2e7d32",
    marginBottom: "20px",
  },
  aboutSection: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    lineHeight: "1.8",
    fontSize: "16px",
    color: "#333",
  },
  subTitle: {
    color: "#2e7d32",
    marginTop: "25px",
  },
};

export default About;
