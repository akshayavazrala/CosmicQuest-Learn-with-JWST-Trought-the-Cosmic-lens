import React from "react";
import { useNavigate } from "react-router-dom";

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0f2c 0%, #1b2347 60%, #000 100%)",
    color: "#fff",
    fontFamily: "'Montserrat', 'Segoe UI', Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 20px",
  },
  title: {
    fontSize: "3.2rem",
    fontWeight: "900",
    letterSpacing: "1px",
    textShadow: "0 2px 16px #0a0f2c, 0 0 40px #1b2347",
    marginBottom: "1.2rem",
    textAlign: "center",
    color: "#e3f2fd",
  },
  subtitle: {
    fontSize: "1.25rem",
    maxWidth: "650px",
    marginBottom: "2.2rem",
    color: "#bbdefb",
    textAlign: "center",
    textShadow: "0 1px 8px #0a0f2c",
    fontWeight: "500",
  },
  buttonRow: {
    display: "flex",
    gap: "2rem",
    marginTop: "1.5rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  button: {
    background: "linear-gradient(90deg, #1565c0 0%, #0d47a1 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "18px",
    padding: "1rem 2.2rem",
    fontSize: "1.15rem",
    fontWeight: "700",
    letterSpacing: "1px",
    boxShadow: "0 2px 16px #1565c088, 0 0 8px #0d47a188",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s, background 0.2s",
  },
  buttonHover: {
    transform: "scale(1.07)",
    boxShadow: "0 4px 32px #1565c0cc, 0 0 16px #0d47a1cc",
    background: "linear-gradient(90deg, #0d47a1 0%, #1565c0 100%)",
  },
  footer: {
    marginTop: "3rem",
    fontSize: "1rem",
    color: "#90caf9",
    textAlign: "center",
    fontWeight: "400",
  },
};

function HomePage() {
  const [hovered, setHovered] = React.useState(null);
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.title}>
        Learning Through the Looking Glass
      </div>
      <div style={styles.subtitle}>
        Explore NASA’s James Webb Space Telescope! Play, learn, and journey through the universe with stunning images and interactive challenges. Ready to discover the cosmos?
      </div>
      <div style={styles.buttonRow}>
        <button
          style={{
            ...styles.button,
            ...(hovered === "learn" ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setHovered("learn")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => navigate("/learn")}
        >
          Learn Before You Play
        </button>
        <button
          style={{
            ...styles.button,
            ...(hovered === "arcade" ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setHovered("arcade")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => navigate("/arcade")}
        >
          Enter the Arcade
        </button>
      </div>
      <div style={styles.footer}>
        <span>Inspired by NASA’s JWST | Space Apps Challenge 2025</span>
      </div>
    </div>
  );
}

export default HomePage;
