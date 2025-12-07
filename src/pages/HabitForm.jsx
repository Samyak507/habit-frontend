import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useNavigate, useParams } from "react-router-dom";

const HabitForm = () => {
  const { id } = useParams(); // if present → editing mode
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    frequency: "DAILY",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  // Fetch habit for editing
  const loadHabit = async () => {
    if (!id) return; // create mode

    try {
      const res = await api.get("/habits");
      const habit = res.data.habits.find((h) => h.id === Number(id));

      if (!habit) return alert("Habit not found");

      setForm({
        name: habit.name,
        frequency: habit.frequency,
        category: habit.category || "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to load habit");
    }
  };

  useEffect(() => {
    loadHabit();
  }, [id]);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      if (id) {
        // Edit existing
        await api.put(`/habits/${id}`, form);
        alert("Habit updated!");
      } else {
        // Create new
        await api.post("/habits", form);
        alert("Habit created!");
      }

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{id ? "Edit Habit" : "Create Habit"}</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          maxWidth: "400px",
        }}
      >
        {/* HABIT NAME */}
        <input
          type="text"
          placeholder="Habit name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        />

        {/* FREQUENCY */}
        <select
          value={form.frequency}
          onChange={(e) => setForm({ ...form, frequency: e.target.value })}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        >
          <option value="DAILY">Daily</option>
          <option value="WEEKLY">Weekly</option>
        </select>

        {/* CATEGORY */}
        <input
          type="text"
          placeholder="Category (optional)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        />

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px",
            background: "#673ab7",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {loading ? "Saving..." : id ? "Update Habit" : "Create Habit"}
        </button>
      </form>
    </div>
  );
};

export default HabitForm;
