// src/routes/PublicRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Spin } from "antd";

interface PublicRouteProps {
  component: React.ComponentType;
  restricted?: boolean;
}

export const PublicRoute: React.FC<PublicRouteProps> = ({
  component: Component,
  restricted = false,
}) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <Spin size="large" style={{ display: "block", margin: "auto" }} />;
  }

  if (isAuthenticated && restricted) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Component />;
};
