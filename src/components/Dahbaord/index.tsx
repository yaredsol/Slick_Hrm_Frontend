import React, { useState } from "react";
import {
  Card,
  Typography,
  Row,
  Col,
  Space,
  Button,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  ToolOutlined,
  ControlOutlined,
  CarOutlined,
  AppstoreOutlined,
  BgColorsOutlined,
  SyncOutlined,
  ThunderboltOutlined,
  ApartmentOutlined,
  ShopOutlined,
  EnvironmentOutlined,
  ScheduleOutlined,
  ForkOutlined,
  FileDoneOutlined,
  CustomerServiceOutlined,
  LineChartOutlined,
  SettingOutlined,
  DollarCircleOutlined,
  BankOutlined,
  LeftOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import StatCard from "../../uicontrols/StatCard/StatCard";
import ActionButton from "../../uicontrols/ActionButton/ActionButton";
import "../../asset/main.scss";

const { Title, Text } = Typography;

const featureItemIconColorMap: Record<
  string,
  { icon: React.ReactNode; color: string }
> = {
  User: { icon: <UserOutlined />, color: "#1890ff" },
  Permission: { icon: <LockOutlined />, color: "#1890ff" },
  "User Role": { icon: <TeamOutlined />, color: "#1890ff" },
  "Permission Category": { icon: <SafetyCertificateOutlined />, color: "#1890ff" },
  Actions: { icon: <ToolOutlined />, color: "#1890ff" },
  Controller: { icon: <ControlOutlined />, color: "#1890ff" },

  "Car Body Type": { icon: <CarOutlined />, color: "#52c41a" },
  "Car Brand": { icon: <AppstoreOutlined />, color: "#52c41a" },
  "Car Color": { icon: <BgColorsOutlined />, color: "#52c41a" },
  "Car Drive Type": { icon: <SyncOutlined />, color: "#52c41a" },
  "Fuel Type": { icon: <ThunderboltOutlined />, color: "#52c41a" },

  "Business Group": { icon: <ApartmentOutlined />, color: "#722ed1" },
  Company: { icon: <ShopOutlined />, color: "#722ed1" },
  Branch: { icon: <EnvironmentOutlined />, color: "#722ed1" },

  "Transport Type": { icon: <CarOutlined />, color: "#fa8c16" },
  Route: { icon: <ForkOutlined />, color: "#fa8c16" },
  Schedule: { icon: <ScheduleOutlined />, color: "#fa8c16" },

  "Sales Orders": { icon: <FileDoneOutlined />, color: "#f5222d" },
  Invoices: { icon: <CustomerServiceOutlined />, color: "#f5222d" },
  Customers: { icon: <TeamOutlined />, color: "#f5222d" },
};

const Dashboard = () => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const featureButtons = [
    {
      icon: <UserOutlined />,
      title: "User Management",
      color: "#1890ff",
      onClick: () => setSelectedFeature("User Management"),
    },
    {
      icon: <SettingOutlined />,
      title: "Car Setting",
      color: "#52c41a",
      onClick: () => setSelectedFeature("Car Setting"),
    },
    {
      icon: <BankOutlined />,
      title: "Set Company",
      color: "#722ed1",
      onClick: () => setSelectedFeature("Set Company"),
    },
    {
      icon: <CarOutlined />,
      title: "Transport Service",
      color: "#fa8c16",
      onClick: () => setSelectedFeature("Transport Service"),
    },
    {
      icon: <DollarCircleOutlined />,
      title: "Car Sales",
      color: "#f5222d",
      onClick: () => setSelectedFeature("Car Sales"),
    },
  ];

  const quickStats = [
    { title: "Total Users", value: "1,248", icon: <TeamOutlined />, change: "+12%", color: "#1890ff" },
    { title: "Revenue", value: "$34,567", icon: <DollarCircleOutlined />, change: "+8%", color: "#52c41a" },
    { title: "Active Services", value: "24", icon: <CarOutlined />, change: "-2%", color: "#fa8c16" },
    { title: "Reports", value: "56", icon: <FileTextOutlined />, change: "+23%", color: "#722ed1" },
  ];

  const resetSelection = () => {
    setSelectedFeature(null);
    setActiveItem(null);
  };

  const getFeatureItems = (feature: string) => {
    switch (feature) {
      case "User Management":
        return ["User", "Permission", "User Role", "Actions", "Controller", "Permission Category"];
      case "Car Setting":
        return ["Car Body Type", "Car Brand", "Car Color", "Car Drive Type", "Fuel Type"];
      case "Set Company":
        return ["Business Group", "Company", "Branch"];
      case "Transport Service":
        return ["Transport Type", "Route", "Schedule"];
      case "Car Sales":
        return ["Sales Orders", "Invoices", "Customers"];
      default:
        return [];
    }
  };

  const handleItemClick = (label: string) => {
    setActiveItem(label);
    console.log(`Navigating to ${label} under ${selectedFeature}`);
  };

  return (
    <div
      className="dashboard-container"
      style={{
        background: "var(--app-bg-color)",
        color: "var(--app-text-color)",
        fontFamily: "var(--app-font-family)",
        fontSize: "var(--app-font-size)",
        padding: 24,
        minHeight: "100vh",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row gutter={[16, 16]}>
          {selectedFeature === null ? (
            <>
              <Col span={24}>
                <Card className="dashboard-header">
                  <div className="header-content">
                    <Title level={2}>Welcome back!</Title>
                    <Text type="secondary">
                      Here's what's happening with your business today
                    </Text>
                  </div>
                </Card>
              </Col>

              <Col span={24}>
                <Card className="stats-container">
                  <Row gutter={[24, 24]}>
                    {quickStats.map((stat, index) => (
                      <Col key={index} xs={24} sm={12} md={6}>
                        <StatCard {...stat} />
                      </Col>
                    ))}
                  </Row>
                </Card>
              </Col>

              <Col span={24}>
                <Card
                  className="Browse"
                  title={
                    <div
                      className="actions-title"
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <LineChartOutlined />
                      <span>Browse</span>
                    </div>
                  }
                >
                  <Space size="large" wrap className="actions-space">
                    {featureButtons.map((button, index) => (
                      <ActionButton key={index} {...button} />
                    ))}
                  </Space>
                </Card>
              </Col>
            </>
          ) : (
            <Col span={24}>
              <motion.div whileHover={{ scale: 1.005 }}>
                <Card
                  className="feature-section"
                  title={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      <Button
                        onClick={resetSelection}
                        type="text"
                        icon={<LeftOutlined style={{ fontSize: 20 }} />}
                        aria-label="Go Back"
                        style={{ margin: 0, padding: 0 }}
                      />
                      <div>
                        <Title level={3} style={{ marginBottom: 0 }}>
                          {selectedFeature}
                        </Title>
                        <Text type="secondary" style={{ fontSize: 14 }}>
                          Manage and configure the following items.
                        </Text>
                      </div>
                    </div>
                  }
                  bodyStyle={{ padding: "24px 32px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 24,
                      justifyContent: "center",
                      paddingTop: 8,
                    }}
                  >
                    {getFeatureItems(selectedFeature).map((label) => {
                      const { icon, color } =
                        featureItemIconColorMap[label] || {
                          icon: <UserOutlined />,
                          color: "#000",
                        };
                      const isActive = activeItem === label;

                      return (
                        <motion.div
                          key={label}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleItemClick(label)}
                          style={{
                            width: 100,
                            cursor: "pointer",
                            textAlign: "center",
                            userSelect: "none",
                          }}
                        >
                          <div
                            style={{
                              margin: "0 auto",
                              width: 48,
                              height: 48,
                              borderRadius: "50%",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              color: isActive ? "#fff" : color,
                              backgroundColor: isActive ? color : "transparent",
                              border: `2px solid ${color}`,
                              transition: "all 0.3s ease",
                              fontSize: 24,
                            }}
                          >
                            <span
                              style={{
                                color: isActive ? "#fff" : color,
                                fontSize: 24,
                              }}
                            >
                              {icon}
                            </span>
                          </div>
                          <div
                            style={{
                              marginTop: 8,
                              fontWeight: 600,
                              color: "var(--app-text-color)",
                              fontSize: 14,
                            }}
                            title={label}
                          >
                            {label}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </Card>
              </motion.div>
            </Col>
          )}
        </Row>
      </motion.div>
    </div>
  );
};

export default Dashboard;
