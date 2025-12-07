import React, { useState } from "react";
import { api } from "../lib/api";
import { useNavigate } from "react-router-dom";

const HabitCard = ({ habit, refresh }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCheckIn = async () => {
    try {
      setLoading(true);
      await api.post(`/habits/${habit.id}/checkin`);
      alert("Check-in recorded!");
      refresh();
    } catch (err) {
      alert(err.response?.data?.message || "Check-in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this habit?")) return;

    try {
      setLoading(true);
      await api.delete(`/habits/${habit.id}`);
      alert("Habit deleted");
      refresh();
    } catch (err) {
      alert("Failed to delete habit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "15px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        marginBottom: "15px",
        background: "white",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ margin: "0 0 5px" }}>{habit.name}</h3>

      <p style={{ margin: "4px 0" }}>
        <b>Frequency:</b> {habit.frequency}
      </p>
      <p style={{ margin: "4px 0" }}>
        <b>Category:</b> {habit.category || "None"}
      </p>
      <p style={{ margin: "4px 0" }}>
        <b>Streak:</b> 🔥 {habit.streak} days
      </p>
      <p style={{ margin: "4px 0" }}>
        <b>Total Check-ins:</b> {habit.totalCheckIns}
      </p>

      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        {/* CHECK-IN BUTTON */}
        <button
          disabled={loading}
          onClick={handleCheckIn}
          style={{
            padding: "8px 12px",
            background: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {loading ? "..." : "Check-In"}
        </button>

        {/* EDIT BUTTON */}
        <button
          onClick={() => navigate(`/edit/${habit.id}`)}
          style={{
            padding: "8px 12px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Edit
        </button>

        {/* DELETE BUTTON */}
        <button
          disabled={loading}
          onClick={handleDelete}
          style={{
            padding: "8px 12px",
            background: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default HabitCard;
