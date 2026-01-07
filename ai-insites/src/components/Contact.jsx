function Contact() {
  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.heading}>Get in Touch</h2>

      <p style={styles.text}>
        Interested in AI-driven insights? Let’s connect and explore how AI
        InSites can help you.
      </p>

      <button style={styles.button}>Contact Now</button>
    </section>
  );
}

const styles = {
  section: {
    padding: "80px 40px",
    backgroundColor: "#0f172a",
    color: "white",
    textAlign: "center",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "18px",
    maxWidth: "600px",
    margin: "0 auto 30px",
    opacity: 0.9,
  },
  button: {
    padding: "12px 30px",
    fontSize: "16px",
    backgroundColor: "#38bdf8",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Contact;
