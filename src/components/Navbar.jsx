import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        🎬 Ulaga Cinema
      </div>

      <div className="nav-actions">
        <Link to="/">Movies</Link>
        <Link to="/add-movie" className="add-btn">+ Add Movie</Link>
      </div>
    </nav>
  );
}




export default Navbar;
