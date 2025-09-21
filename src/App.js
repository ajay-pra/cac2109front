import React, { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // for async check

  useEffect(() => {
    const checkLogin = async () => {
      const params = new URLSearchParams(window.location.search);
      const saved = localStorage.getItem("isAuthenticated");

      if (params.get("auth") === "success" || saved === "true") {
        try {
          // Verify backend still has valid tokens
          const res = await fetch("http://localhost:5000/my-videos");
          const data = await res.json();
          if (data.success) {
            localStorage.setItem("isAuthenticated", "true");
            setIsAuthenticated(true);
            // Remove auth param from URL
            window.history.replaceState({}, document.title, "/");
          } else {
            // Backend tokens missing → logout
            localStorage.removeItem("isAuthenticated");
            setIsAuthenticated(false);
          }
        } catch {
          localStorage.removeItem("isAuthenticated");
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    checkLogin();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/logout"); // Clear backend tokens
      localStorage.removeItem("isAuthenticated"); // Clear frontend state
      setIsAuthenticated(false);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mt-5">
        <h1>YouTube Manager</h1>
        <button
          className="btn btn-primary"
          onClick={() => (window.location.href = "http://localhost:5000/auth")}
        >
          Login with YouTube
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>YouTube Manager</h1>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <Dashboard />
    </div>
  );
}

export default App;
