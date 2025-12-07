import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import HabitForm from "./pages/HabitForm";
import Social from "./pages/Social";
import { useAuth } from "./store/auth";

const App = () => {
  const { token } = useAuth();

  return (
    <BrowserRouter>
      {token && <Navbar />}

      <Routes>
        {!token ? (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<HabitForm />} />
            <Route path="/edit/:id" element={<HabitForm />} />  {/* ← ADD THIS */}
            <Route path="/social" element={<Social />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
