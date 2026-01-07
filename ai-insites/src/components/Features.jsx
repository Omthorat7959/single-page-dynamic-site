function Features() {
  return (
    <section id="features" style={styles.section}>
      <h2 style={styles.heading}>Key Features</h2>

      <div style={styles.container}>
        <div style={styles.card}>
          <h3>📊 Data Analysis</h3>
          <p>
            Analyze structured datasets to uncover trends and patterns
            efficiently.
          </p>
        </div>

        <div style={styles.card}>
          <h3>🤖 Machine Learning Models</h3>
          <p>
            Uses regression and classification models to generate predictions.
          </p>
        </div>

        <div style={styles.card}>
          <h3>⚡ Fast Insights</h3>
          <p>
            Optimized algorithms provide quick and reliable results.
          </p>
        </div>

        <div style={styles.card}>
          <h3>🔐 Secure Processing</h3>
          <p>
            Data is processed with security and scalability in mind.
          </p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "90px 40px",
    backgroundColor: "#020617", // DARK BACKGROUND
    textAlign: "center",
  },
  heading: {
    fontSize: "34px",
    marginBottom: "50px",
    color: "#e5e7eb", // LIGHT TEXT
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    maxWidth: "1100px",
    margin: "0 auto",
  },
  card: {
    padding: "30px",
    backgroundColor: "#0f172a",
    borderRadius: "12px",
    color: "#e5e7eb",
    border: "1px solid #38bdf8",
    boxShadow: "0 12px 28px rgba(56,189,248,0.2)",
  },
};

export default Features;
