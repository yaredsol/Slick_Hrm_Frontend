import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="fullscreen-background">
      <div
        className="glass-panel"
        style={{ textAlign: "center", padding: "40px" }}
      >
        <img
          src="/logo.png"
          alt="Slick HRM"
          style={{ width: 80, marginBottom: 20 }}
        />
        <h1 style={{ color: "#fff" }}>Welcome to Slick HRM</h1>
        <p style={{ color: "#fff", marginBottom: 30 }}>
          Your one-stop solution for human resource management.
        </p>
        <Button type="primary" size="large" onClick={() => navigate("/login")}>
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default LandingPage;
