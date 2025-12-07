import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import HabitCard from "../components/HabitCard";

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const res = await api.get("/habits");
      setHabits(res.data.habits || []);
    } catch (err) {
      alert("Failed to load habits");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Habits</h2>

      <button
        onClick={() => navigate("/create")}
        style={{
          padding: "10px 18px",
          marginBottom: "20px",
          background: "#673ab7",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        + Create New Habit
      </button>

      {loading ? (
        <p>Loading habits...</p>
      ) : habits.length === 0 ? (
        <p>You have no habits yet. Create one!</p>
      ) : (
        habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} refresh={fetchHabits} />
        ))
      )}
    </div>
  );
};

export default Dashboard;
