import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        padding: "15px 20px",
        background: "#673ab7",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>Habit Tracker</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link style={{ color: "white" }} to="/dashboard">
          Dashboard
        </Link>
        <Link style={{ color: "white" }} to="/social">
          Social
        </Link>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            background: "white",
            color: "#673ab7",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
