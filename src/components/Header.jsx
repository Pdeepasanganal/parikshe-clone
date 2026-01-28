import { Link } from "react-router-dom";

function Header() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      <Link to="/about" style={{ marginRight: "10px" }}>About</Link>
      <Link to="/careers" style={{ marginRight: "10px" }}>Careers</Link>
      <Link to="/contact" style={{ marginRight: "10px" }}>Contact</Link>
      <Link to="/sslc">SSLC</Link>
    </nav>
  );
}

export default Header;
