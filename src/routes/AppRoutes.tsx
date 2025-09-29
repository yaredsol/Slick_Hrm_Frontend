// src/routes/AppRoutes.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";

import LoginPage from "../components/login/Login";
import Dashboard from "../components/Dahbaord";
import Campus from "../components/Campus/View";
import CarBrand from "../components/Carbrand/View";
import Company from "../components/Company/View";
import Branch from "../components/Branch/View";
import CUSTOMER from "../components/Customer/View";
import BussinessGroup from "../components/BussinessGroup/View";
import ROLE from "../components/Role/View";
import SUPPLIERTYPE from "../components/SupplierType/View";
import CAR from "../components/Car/View";
import CARCOLOR from "../components/CarColor/View";
import ROLEPERMISSION from "../components/RolePermission/View";
import TASKACTION from "../components/TaskAction/View";
import CARBODYTYPE from "../components/CarBodyTyoe/View";
import CARDRIVETYPE from "../components/CarDriveType/View";
import CONTROLLERACTION from "../components/ControllerAction/View";
import PERMISSION from "../components/Permission/View";
import SUPPLIER from "../components/Supplier/View";
import TASKCONTROLLER from "../components/TaskController/View";
import COMPANYACCOUNT from "../components/CompanyAccount/View";
import TRANSPORTPERFORMA from "../components/TransportPerfornma/View";
import SPECIALINSTRACTION from "../components/Special_Instraction/View";
import CANCELLATIONPOLICY from "../components/CancellationPolicy/View";
import PAYMENT_REQUEST_SETTLEMENT from "../components/Payment_Request_Settlement/View";
import PAYMENT_REQUEST from "../components/PaymentRequest/View";
import GRN from "../components/GRN/View";
import CARSALE from "../components/CarSale/View";
import CARRIER from "../components/Carrier/View";
import TERMANDCONDTION from "../components/Term&Condition/View";
import FUELTYPE from "../components/FuelType/View";
import CARPERFORMA from "../components/CarPerforma/View";
import PAYMENTMETHOD from "../components/PaymentMethod/View";
import EMPLOYEE from "../components/Employee/View";
import PAYMENTCOLLECTION from "../components/PaymentCollection/View";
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
          <Route path="/branch" element={<PrivateRoute component={Branch} />} />
          <Route
            path="/carBrand"
            element={<PrivateRoute component={CarBrand} />}
          />
          <Route
            path="/company"
            element={<PrivateRoute component={Company} />}
          />
          <Route
            path="/customer"
            element={<PrivateRoute component={CUSTOMER} />}
          />
          <Route
            path="/bussinessgroup"
            element={<PrivateRoute component={BussinessGroup} />}
          />
          <Route path="/role" element={<PrivateRoute component={ROLE} />} />
          <Route
            path="/suppliertype"
            element={<PrivateRoute component={SUPPLIERTYPE} />}
          />
          <Route path="/car" element={<PrivateRoute component={CAR} />} />
          <Route
            path="/carcolor"
            element={<PrivateRoute component={CARCOLOR} />}
          />
          <Route
            path="/rolepermission"
            element={<PrivateRoute component={ROLEPERMISSION} />}
          />
          <Route
            path="/taskaction"
            element={<PrivateRoute component={TASKACTION} />}
          />
          <Route
            path="/carbodytype"
            element={<PrivateRoute component={CARBODYTYPE} />}
          />
          <Route
            path="/cardrivetype"
            element={<PrivateRoute component={CARDRIVETYPE} />}
          />
          <Route
            path="/controlleraction"
            element={<PrivateRoute component={CONTROLLERACTION} />}
          />
          <Route
            path="/permission"
            element={<PrivateRoute component={PERMISSION} />}
          />
          <Route
            path="/supplier"
            element={<PrivateRoute component={SUPPLIER} />}
          />
          <Route
            path="/taskcontroller"
            element={<PrivateRoute component={TASKCONTROLLER} />}
          />
          <Route
            path="/companyaccount"
            element={<PrivateRoute component={COMPANYACCOUNT} />}
          />
          <Route
            path="/fueltype"
            element={<PrivateRoute component={FUELTYPE} />}
          />
          <Route
            path="/transportperforma"
            element={<PrivateRoute component={TRANSPORTPERFORMA} />}
          />
          <Route
            path="/carperforma"
            element={<PrivateRoute component={CARPERFORMA} />}
          />
          <Route
            path="/paymentmethod"
            element={<PrivateRoute component={PAYMENTMETHOD} />}
          />
          <Route
            path="/specialinstraction"
            element={<PrivateRoute component={SPECIALINSTRACTION} />}
          />
          <Route
            path="/cancellationpolicy"
            element={<PrivateRoute component={CANCELLATIONPOLICY} />}
          />
          <Route
            path="/termandcondtion"
            element={<PrivateRoute component={TERMANDCONDTION} />}
          />
          <Route
            path="/employee"
            element={<PrivateRoute component={EMPLOYEE} />}
          />
          <Route
            path="/paymentrequestsettlement"
            element={<PrivateRoute component={PAYMENT_REQUEST_SETTLEMENT} />}
          />
          <Route path="/grn" element={<PrivateRoute component={GRN} />} />
          <Route
            path="/paymentrequest"
            element={<PrivateRoute component={PAYMENT_REQUEST} />}
          />
          <Route
            path="/carsale"
            element={<PrivateRoute component={CARSALE} />}
          />
          <Route
            path="/paymentcollection"
            element={<PrivateRoute component={PAYMENTCOLLECTION} />}
          />
          <Route
            path="/carrier"
            element={<PrivateRoute component={CARRIER} />}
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
