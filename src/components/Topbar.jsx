import { useNavigate } from "react-router";

function Topbar() {
  const navigate = useNavigate();

  return (
    <nav className="topbar">
      <button onClick={() => navigate("/Hero")}>Home</button>
      <button onClick={() => navigate("/About")}>About</button>
      <button onClick={() => navigate("/Projects")}>Projects</button>
      <button onClick={() => navigate("/Contact")}>Contact</button>
    </nav>
  );
}

export default Topbar;