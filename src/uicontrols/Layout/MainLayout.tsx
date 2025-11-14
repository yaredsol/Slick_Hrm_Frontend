// src/components/layout/MainLayout.tsx
import React from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import TopBar from "./TopBar";

const { Header, Content } = Layout;

const MainLayout: React.FC = () => {
  return (
    <Layout>
      <Header className="headerholder">
        <TopBar />
      </Header>

      <Content className="contentholder">
        <Outlet />{" "}
        {/* This will render nested routes (like dashboard, profile, etc.) */}
      </Content>
    </Layout>
  );
};

export default MainLayout;
