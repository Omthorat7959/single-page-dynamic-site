function TechStack() {
  return (
   <section id="techstack" style={styles.section}>
      <h2 style={styles.heading}>Technology Stack</h2>

      <div style={styles.container}>
        <div style={styles.card}>⚛️ React.js</div>
        <div style={styles.card}>🐍 Python</div>
        <div style={styles.card}>📊 Pandas & NumPy</div>
        <div style={styles.card}>🤖 Scikit-learn</div>
        <div style={styles.card}>🌐 Netlify</div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 40px",
    backgroundColor: "#020617", // DARK background
    textAlign: "center",
  },
  heading: {
    fontSize: "34px",
    marginBottom: "40px",
    color: "#e5e7eb", // LIGHT heading
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "25px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  card: {
    padding: "25px",
    backgroundColor: "#0f172a", // DARK card
    color: "#38bdf8", // BRIGHT text
    borderRadius: "10px",
    fontSize: "20px",
    fontWeight: "600",
    border: "1px solid #38bdf8",
    boxShadow: "0 10px 25px rgba(56,189,248,0.2)",
  },
};

export default TechStack;
