function Hero() {
  return (
    
    <section id="home" style={styles.hero}>
      <h1 style={styles.title}>
        AI-Powered Insights for Smarter Decisions
      </h1>

      <p style={styles.subtitle}>
        AI InSites helps you analyze data, discover patterns, and generate
        intelligent predictions using machine learning.
      </p>

      <button style={styles.button}>Get Started</button>
    </section>
  );
}

const styles = {
  hero: {
    height: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "0 20px",
    background: "linear-gradient(135deg, #020617, #0f172a)",
    color: "white",
  },
  title: {
    fontSize: "42px",
    maxWidth: "700px",
  },
  subtitle: {
    fontSize: "18px",
    marginTop: "20px",
    maxWidth: "600px",
    opacity: 0.9,
  },
  button: {
    marginTop: "30px",
    padding: "12px 30px",
    fontSize: "16px",
    backgroundColor: "#38bdf8",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Hero;
