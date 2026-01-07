function UseCases() {
  return (
    <section id="usecases" style={styles.section}>
      <h2 style={styles.heading}>Use Cases</h2>

      <div style={styles.list}>
        <div style={styles.item}>📈 Business Forecasting</div>
        <div style={styles.item}>🎓 Student Performance Prediction</div>
        <div style={styles.item}>🛒 Sales & Demand Analysis</div>
        <div style={styles.item}>🏥 Healthcare Risk Assessment</div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 40px",
    textAlign: "center",
    backgroundColor: "#020617", // DARK BACKGROUND
  },
  heading: {
    fontSize: "34px",
    marginBottom: "30px",
    color: "#e5e7eb", // LIGHT TEXT
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  item: {
    padding: "25px",
    backgroundColor: "#0f172a", // DARK CARD
    borderRadius: "10px",
    color: "#38bdf8", // BRIGHT TEXT
    fontSize: "18px",
    fontWeight: "600",
    border: "1px solid #38bdf8",
    boxShadow: "0 10px 25px rgba(56,189,248,0.2)",
  },
};

export default UseCases;
