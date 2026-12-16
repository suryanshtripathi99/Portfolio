import { useNavigate } from "react-router";
import "./Topbar.css";

function Topbar() {
  const navigate = useNavigate();

  return (
    <nav className="topbar">
      <button className="nav-btn" onClick={() => navigate("/Hero")}>
        Home
      </button>

      <button className="nav-btn" onClick={() => navigate("/About")}>
        About
      </button>

      <button className="nav-btn" onClick={() => navigate("/Projects")}>
        Projects
      </button>

      <button className="nav-btn" onClick={() => navigate("/Contact")}>
        Contact
      </button>
    </nav>
  );
}

export default Topbar;