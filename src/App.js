import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", margin: 0 }}>

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px",
          background: "#fff",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
        }}
      >
        <h2 style={{ color: "#f97316" }}>DivineImpact</h2>
        <div>
          <a href="#about" style={{ margin: "0 15px" }}>About</a>
          <a href="#services" style={{ margin: "0 15px" }}>Services</a>
          <a href="#contact" style={{ margin: "0 15px" }}>Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          textAlign: "center",
          padding: "100px 20px",
          background: "linear-gradient(to right, #fff7ed, #ffedd5)",
        }}
      >
        <h1 style={{ fontSize: "48px" }}>
          Bringing Hope & Spiritual Connection Together
        </h1>
        <p style={{ fontSize: "20px", color: "#555" }}>
          Empowering lives through compassion, service and spiritual wellbeing.
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            background: "#f97316",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Join Our Mission
        </button>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>Our Mission</h2>
        <p style={{ maxWidth: "700px", margin: "auto", color: "#666" }}>
          We work to create positive social and spiritual impact through food
          donation, education support and community service.
        </p>
      </section>

      {/* Services */}
      <section
        id="services"
        style={{
          padding: "80px 20px",
          background: "#f9fafb",
          textAlign: "center",
        }}
      >
        <h2>Our Services</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >
          <div style={cardStyle}>
            <h3>Food Donation</h3>
            <p>Serving meals with compassion to communities in need.</p>
          </div>

          <div style={cardStyle}>
            <h3>Spiritual Gatherings</h3>
            <p>Creating peaceful spaces for prayer and growth.</p>
          </div>

          <div style={cardStyle}>
            <h3>Education Support</h3>
            <p>Helping children build brighter futures.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{
          padding: "80px 20px",
          background: "#f97316",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2>Contact Us</h2>

        <form
          style={{
            maxWidth: "500px",
            margin: "20px auto",
            display: "grid",
            gap: "15px",
          }}
        >
          <input placeholder="Your Name" style={inputStyle} />
          <input placeholder="Your Email" style={inputStyle} />
          <textarea
            placeholder="Your Message"
            rows="4"
            style={inputStyle}
          ></textarea>

          <button
            style={{
              padding: "12px",
              background: "#fff",
              color: "#f97316",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
      </section>

    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  width: "250px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
};

export default App;