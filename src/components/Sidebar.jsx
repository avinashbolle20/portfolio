import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const loc = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Qode</div>

      <nav className="sidebar-nav">
        <Link
          to="/"
          className={loc.pathname === "/" ? "sidebar-link active" : "sidebar-link"}
        >
          Home
        </Link>

        <Link
          to="/portfolio"
          className={loc.pathname === "/portfolio" ? "sidebar-link active" : "sidebar-link"}
        >
          Portfolio
        </Link>
      </nav>
    </aside>
  );
}
