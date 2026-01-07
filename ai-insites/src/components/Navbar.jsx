function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav style={styles.navbar}>
      <ul style={styles.menu}>
        <li><button onClick={() => scrollToSection("home")} style={styles.link}>Home</button></li>
        <li><button onClick={() => scrollToSection("features")} style={styles.link}>Features</button></li>
        <li><button onClick={() => scrollToSection("usecases")} style={styles.link}>Use Cases</button></li>
        <li><button onClick={() => scrollToSection("techstack")} style={styles.link}>Tech Stack</button></li>
        <li><button onClick={() => scrollToSection("contact")} style={styles.link}>Contact</button></li>
      </ul>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    position: "fixed",
    width: "100%",
    top: 0,
    backgroundColor: "#020617",
    zIndex: 100,
  },
  menu: {
    display: "flex",
    listStyle: "none",
    gap: "20px",
  },
  link: {
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Navbar;
