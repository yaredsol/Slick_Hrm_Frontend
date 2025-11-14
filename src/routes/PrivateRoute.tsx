// src/routes/PrivateRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import NoPermissionPage from "../account/NoPermissionPage";
import { Spin } from "antd";

interface PrivateRouteProps {
  component: React.ComponentType<any>;
  roles?: string[];
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({
  component: Component,
  roles,
}) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return <Spin size="large" style={{ display: "block", margin: "auto" }} />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const hasPermission = roles
    ? roles.some((role) => user?.roles.includes(role))
    : true;

  if (!hasPermission) {
    return <NoPermissionPage />;
  }

  return <Component />;
};
