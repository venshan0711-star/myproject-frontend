// Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{
      background: "#111",
      padding: "15px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h2>🎬 MovieHub</h2>

      <Link to="/" style={{ color: "white" }}>
        Movies
      </Link>
    </div>
  );
}
