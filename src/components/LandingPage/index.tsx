import React, { useEffect } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

// ✅ Apply theme from localStorage on initial load
const applyThemeFromLocalStorage = () => {
  const fontSize = localStorage.getItem("theme-font-size") || "14";
  const textColor = localStorage.getItem("theme-text-color") || "#000000";
  const bgColor = localStorage.getItem("theme-bg-color") || "#ffffff";
  const fontFamily = localStorage.getItem("theme-font-family") || "Arial";

  document.documentElement.style.setProperty(
    "--app-font-size",
    fontSize + "px"
  );
  document.documentElement.style.setProperty("--app-text-color", textColor);
  document.documentElement.style.setProperty("--app-bg-color", bgColor);
  document.documentElement.style.setProperty("--app-font-family", fontFamily);
};

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    applyThemeFromLocalStorage(); // Load theme on mount
  }, []);

  return (
    <div
      className="fullscreen-background"
      style={{
        backgroundColor: "var(--app-bg-color)",
        fontFamily: "var(--app-font-family)",
        color: "var(--app-text-color)",
        fontSize: "var(--app-font-size)",
      }}
    >
      <div
        className="glass-panel"
        style={{ textAlign: "center", padding: "40px" }}
      >
        {/* <img
          src="/logo.png"
          alt="Slick HRM"
          style={{ width: 80, marginBottom: 20 }}
        /> */}
        <h1>Welcome to Business Management</h1>
        <p style={{ marginBottom: 30 }}>
          Your one-stop solution for Business Management.
        </p>
        <Button type="primary" size="large" onClick={() => navigate("/login")}>
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default LandingPage;
