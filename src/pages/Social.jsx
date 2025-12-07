import React, { useState, useEffect } from "react";
import { api } from "../lib/api";

const Social = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activities, setActivities] = useState([]);

  // Format dates safely
  const formatDate = (date) => {
    const d = new Date(date);
    return isNaN(d.getTime()) ? "No date available" : d.toLocaleString();
  };

  // Fetch friends' activity feed
  const fetchActivity = async () => {
    try {
      const res = await api.get("/social/activity-feed");
      setActivities(res.data.activities || []);
    } catch (err) {
      console.error(err);
      alert("Failed to load activity feed");
    }
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  // Search for users
  const handleSearch = async (q) => {
    setQuery(q);

    if (!q.trim()) {
      setResults([]);
      return;
    }

    try {
      const res = await api.get(`/social/search?query=${q}`);
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
    }
  };

  // Follow a user
  const followUser = async (id) => {
    try {
      await api.post(`/social/follow/${id}`);
      alert("Followed successfully!");
      setQuery("");
      setResults([]);
      fetchActivity();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to follow user");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Social</h2>

      {/* SEARCH BOX */}
      <input
        type="text"
        value={query}
        placeholder="Search users by name or email..."
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {/* SEARCH RESULTS */}
      {results.map((user) => (
        <div
          key={user.id}
          style={{
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "6px",
            marginBottom: "10px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>
            {user.name} — <small>{user.email}</small>
          </span>

          <button
            onClick={() => followUser(user.id)}
            style={{
              padding: "6px 12px",
              background: "#673ab7",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Follow
          </button>
        </div>
      ))}

      <hr style={{ margin: "20px 0" }} />

      {/* ACTIVITY FEED */}
      <h3>Friends' Activity</h3>

      {activities.length === 0 ? (
        <p>No recent activity yet.</p>
      ) : (
        activities.map((act) => (
          <div
            key={act.checkInId}
            style={{
              padding: "12px",
              border: "1px solid #eee",
              borderRadius: "6px",
              marginBottom: "12px",
            }}
          >
            <strong>{act.userName}</strong> checked in on
            <strong> {act.habitName}</strong>
            <br />
            <small>
              {act.timestamp
                ? new Date(act.timestamp).toLocaleString()
                : "No date available"}
            </small>
          </div>
        ))
      )}

    </div>
  );
};

export default Social;
