import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <div className="navbar">
      <div style={{maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", gap:20}}>
        <div style={{fontWeight:700, fontSize:20}}>Qode - Frontend Task</div>
        <nav style={{display:"flex", gap:12}}>
          <Link to="/" style={{color: loc.pathname === "/" ? "#9be3c1" : "#ffffff", textDecoration:"none"}}>Home</Link>
          <Link to="/portfolio" style={{color: loc.pathname === "/portfolio" ? "#9be3c1" : "#ffffff", textDecoration:"none"}}>Portfolio</Link>
        </nav>
      </div>
    </div>
  );
}
