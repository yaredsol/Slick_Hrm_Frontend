// src/routes/AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";
import LoginPage from "../components/login/Login";
import BussinessGroup from "../components/BussinessGroup/View";
import LandingPage from "../components/LandingPage";
import Error404 from "../auth/error404";
import UnauthorizedPage from "../account/UnauthorizedPage";
import Layout from "../uicontrols/Layout/MainLayout";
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
            path="/bussinessgroup"
            element={<PrivateRoute component={BussinessGroup} />}
          />
       </Route>
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <SettingsPanel />
    </div>
  );
};

export default AppRoutes;
