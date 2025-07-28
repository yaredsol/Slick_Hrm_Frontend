// src/routes/AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";

import LoginPage from "../components/login/Login";
import Dashboard from "../components/Dahbaord";
import Campus from "../components/Campus/View";
import Branch from "../components/Branch/View";
import LandingPage from "../components/LandingPage";
import Error404 from "../auth/error404";
import UnauthorizedPage from "../account/UnauthorizedPage";
import Layout from "../uicontrols/Layout/MainLayout";
import ProfilePage from "../components/Profile";
import VerifyToken from "../components/VerifyToken";
import SettingsPanel from "../components/setting/SettingsPanel";
const AppRoutes = () => {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<PublicRoute component={LandingPage} />} />
        <Route
          path="/verify-token"
          element={<PublicRoute component={VerifyToken} />}
        />
        <Route
          path="/login"
          element={<PublicRoute component={LoginPage} restricted />}
        />
        <Route element={<Layout />}>
          <Route
            path="/dashboard"
            element={<PrivateRoute component={Dashboard} />}
          />
          <Route
            path="/profile"
            element={<PrivateRoute component={ProfilePage} />}
          />
          <Route path="/campus" element={<PrivateRoute component={Campus} />} />
          <Route path="branch" element={<PrivateRoute component={Branch} />} />
        </Route>

        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <SettingsPanel />
    </div>
  );
};

export default AppRoutes;
