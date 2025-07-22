import React, { useState } from "react";
import {
  Card,
  Typography,
  Row,
  Col,
  Space,
  Button,
  ConfigProvider,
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
// import SettingsPanel from "../../components/setting/SettingsPanel";

const { Title, Text } = Typography;

const featureItemIconColorMap: Record<
  string,
  { icon: React.ReactNode; color: string }
> = {
  User: { icon: <UserOutlined />, color: "#1890ff" },
  Permission: { icon: <LockOutlined />, color: "#1890ff" },
  "User Role": { icon: <TeamOutlined />, color: "#1890ff" },
  "PermissionCategory": { icon: <SafetyCertificateOutlined />, color: "#1890ff" },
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
  const [showFeatureContent, setShowFeatureContent] = useState(false);

  const featureButtons = [
    {
      icon: <UserOutlined />,
      title: "User Management",
      color: "#1890ff",
    },
    {
      icon: <SettingOutlined />,
      title: "Car Setting",
      color: "#52c41a",
    },
    {
      icon: <BankOutlined />,
      title: "Set Company",
      color: "#722ed1",
    },
    {
      icon: <CarOutlined />,
      title: "Transport Service",
      color: "#fa8c16",
    },
    {
      icon: <DollarCircleOutlined />,
      title: "Car Sales",
      color: "#f5222d",
    },
  ];

  const quickStats = [
    { title: "Total Users", value: "1,248", icon: <TeamOutlined />, change: "+12%", color: "#1890ff" },
    { title: "Revenue", value: "$34,567", icon: <DollarCircleOutlined />, change: "+8%", color: "#52c41a" },
    { title: "Active Services", value: "24", icon: <CarOutlined />, change: "-2%", color: "#fa8c16" },
    { title: "Reports", value: "56", icon: <FileTextOutlined />, change: "+23%", color: "#722ed1" },
  ];

  const handleFeatureClick = (feature: string) => {
    setSelectedFeature(feature);
    setShowFeatureContent(true);
  };

  const handleBackClick = () => {
    setShowFeatureContent(false);
    setSelectedFeature(null);
    setActiveItem(null);
  };

  const getFeatureItems = (feature: string) => {
    switch (feature) {
      case "User Management":
        return ["User", "Permission", "User Role", "Actions", "Controller", "PermissionCategory"];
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
    // Add your navigation logic here
  };

  const FeatureItem = ({ label }: { label: string }) => {
    const { icon, color } = featureItemIconColorMap[label] || { icon: <UserOutlined />, color: "#000" };
    const isActive = activeItem === label;

    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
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
          {icon}
        </div>
        <div
          style={{
            marginTop: 8,
            fontWeight: 600,
            color: "var(--app-text-color)",
            fontSize: "var(--app-font-size)",
            fontFamily: "var(--app-font-family)",
          }}
          title={label}
        >
          {label}
        </div>
      </motion.div>
    );
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: parseInt(localStorage.getItem("theme-font-size") || "14"),
          fontFamily: localStorage.getItem("theme-font-family") || "Arial, sans-serif",
          colorText: localStorage.getItem("theme-text-color") || "#000000",
          colorBgBase: localStorage.getItem("theme-bg-color") || "#ffffff",
        },
      }}
    >
      <div className="dashboard-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row gutter={[16, 16]}>
            {/* WELCOME FIRST */}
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

            {/* BROWSE SECOND */}
            <Col span={24}>
              <Card
  className="Browse"
  title={
    <div className="actions-title" style={{ display: "flex", alignItems: "center" }}>
      <LineChartOutlined />
      <Text
        strong
        style={{
          marginLeft: 8,
          fontSize: "var(--app-font-size)",
          fontFamily: "var(--app-font-family)",
          color: "var(--app-text-color)",
        }}
      >
        Pick a Feature
      </Text>
      {showFeatureContent && (
        <Button
          onClick={handleBackClick}
          type="text"
          icon={<LeftOutlined />}
          aria-label="Go Back"
          style={{ marginLeft: 'auto' }}
        />
      )}
    </div>
  }
>
                {!showFeatureContent ? (
                  <Space className="actions-space">
                    {featureButtons.map((button, index) => (
                      <ActionButton
                        key={index}
                        {...button}
                        onClick={() => handleFeatureClick(button.title)}
                      />
                    ))}
                  </Space>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="feature-content"
                  >
                    <Title level={4}>{selectedFeature}</Title>
                    <div className="feature-items">
                      {getFeatureItems(selectedFeature!).map((label) => (
                        <FeatureItem key={label} label={label} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </Card>
            </Col>

            {/* STATS THIRD */}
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
          </Row>
        </motion.div>
      </div>
    </ConfigProvider>
  );
};

export default Dashboard;
