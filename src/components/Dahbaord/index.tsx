import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { Pie, PieChart, Sector, SectorProps } from "recharts";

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
  TruckOutlined,
  ExceptionOutlined,
  TransactionOutlined, 
  CreditCardOutlined, 
  FileSyncOutlined, 
  MoneyCollectOutlined, 
  FundOutlined, 
  SwapOutlined, 
  AccountBookOutlined,
  TagOutlined,
  ExperimentOutlined,
  FileSearchOutlined,
  ShoppingOutlined,
  UserSwitchOutlined,
  PartitionOutlined,
  FileExclamationOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import StatCard from "../../uicontrols/StatCard/StatCard";
import ActionButton from "../../uicontrols/ActionButton/ActionButton";
import "../../asset/main.scss";
import { useNavigate } from "react-router-dom";
import {
  DASHBOARD,
  DASHBOARD_STATE,
} from "../../state/actions/actionDashboard";
import * as actionCreators from "../../state/actionCreators/dashboardAction";

const { Title, Text } = Typography;

const featureItemIconColorMap: Record<
  string,
  { icon: React.ReactNode; color: string }
> = {
 // User & Permission Management 
  Role: { icon: <TeamOutlined />, color: "#1890ff" },
  RolePermission: { icon: <SafetyCertificateOutlined />, color: "#1890ff" },
  Permission: { icon: <LockOutlined />, color: "#1890ff" },
  TaskAction: { icon: <ToolOutlined />, color: "#1890ff" },
  ControllerAction: { icon: <ControlOutlined />, color: "#1890ff" },
  TaskController: { icon: <SettingOutlined />, color: "#1890ff" }, // Changed from ControlOutlined
  Employee: { icon: <UserOutlined />, color: "#1890ff" },

  // Company & Branch Management 
  Company: { icon: <ShopOutlined />, color: "#722ed1" },
  BusinessGroup: { icon: <ApartmentOutlined />, color: "#722ed1" },
  Branch: { icon: <EnvironmentOutlined />, color: "#722ed1" },
  CompanyAccount: { icon: <AccountBookOutlined />, color: "#722ed1" }, // Changed from BankOutlined

  // Car Settings & Management 
  Car: { icon: <CarOutlined />, color: "#52c41a" },
  CarBrand: { icon: <TagOutlined />, color: "#52c41a" }, // Changed from AppstoreOutlined
  CarColor: { icon: <BgColorsOutlined />, color: "#52c41a" },
  CarBodyType: { icon: <ExperimentOutlined />, color: "#52c41a" }, // Changed from CarOutlined
  CarDriveType: { icon: <SyncOutlined />, color: "#52c41a" },
  FuelType: { icon: <ThunderboltOutlined />, color: "#52c41a" },

  // Transport Services 
  TransportPerforma: { icon: <TruckOutlined />, color: "#fa8c16" },
  CarPerforma: { icon: <FileSearchOutlined />, color: "#fa8c16" }, // Changed from FileDoneOutlined
  CarSale: { icon: <ShoppingOutlined />, color: "#fa8c16" }, // Changed from DollarCircleOutlined

  // Customers & Suppliers 
  Customer: { icon: <UserSwitchOutlined />, color: "#13c2c2" }, // Changed from TeamOutlined
  Supplier: { icon: <PartitionOutlined />, color: "#13c2c2" }, // Changed from ShopOutlined


  // Payments & Finance
 PaymentMethod: { icon: <CreditCardOutlined />, color: "#eb2f96" },
  PaymentRequest: { icon: <MoneyCollectOutlined />, color: "#eb2f96" },
  PaymentRequestSettlement: { icon: <SafetyCertificateOutlined />, color: "#eb2f96"},
  GRN: { icon: <AccountBookOutlined />, color: "#eb2f96" },
  BankStatement: { icon: <FileSyncOutlined />, color: "#eb2f96" },
  Loan: { icon: <FundOutlined />, color: "#eb2f96" },
  RTGS: { icon: <SwapOutlined />, color: "#eb2f96" },

  // Policies & Agreements
    SpecialInstruction: { icon: <FileExclamationOutlined />, color: "#faad14" }, 
  CancellationPolicy: { icon: <CloseCircleOutlined />, color: "#faad14" }, 
  TermAndCondition: { icon: <FileTextOutlined />, color: "#faad14" },
};

// Define callback types for action creators
type SuccessCallback = (message?: string) => void;
type ErrorCallback = (error: string) => void;

type DashboardProps = {
  dashboard: DASHBOARD_STATE;
  loading: boolean;
  fetchApprovedTransportPerformas: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchClientApprovedTransportPerformas: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchClientApprovedCarPerformas: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchClientApprovedCarSales: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchUsersCount: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchCustomersCount: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchGRNStatistics: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchCarSalesAmount: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchTransportSalesAmount: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
  fetchBranchSales: (
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
};

const Dashboard: React.FC<DashboardProps> = ({
  dashboard,
  loading,
  fetchApprovedTransportPerformas,
  fetchClientApprovedTransportPerformas,
  fetchClientApprovedCarPerformas,
  fetchClientApprovedCarSales,
  fetchUsersCount,
  fetchCustomersCount,
  fetchGRNStatistics,
  fetchCarSalesAmount,
  fetchTransportSalesAmount,
  fetchBranchSales,
}) => {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [showFeatureContent, setShowFeatureContent] = useState(false);
  const navigate = useNavigate();

  // Fetch data on component mount - WITH PROPER CALLBACKS
  useEffect(() => {
    const onSuccess = (message?: string) => {};

    const onError = (error: string) => {};

    // Call action creators with required callbacks
    fetchApprovedTransportPerformas(onSuccess, onError);
    fetchClientApprovedTransportPerformas(onSuccess, onError);
    fetchClientApprovedCarPerformas(onSuccess, onError);
    fetchClientApprovedCarSales(onSuccess, onError);
    fetchUsersCount(onSuccess, onError);
    fetchCustomersCount(onSuccess, onError);
    fetchGRNStatistics(onSuccess, onError);
    fetchCarSalesAmount(onSuccess, onError);
    fetchTransportSalesAmount(onSuccess, onError);
    fetchBranchSales(onSuccess, onError);
  }, [
    fetchApprovedTransportPerformas,
    fetchClientApprovedTransportPerformas,
    fetchClientApprovedCarPerformas,
    fetchClientApprovedCarSales,
    fetchUsersCount,
    fetchCustomersCount,
    fetchGRNStatistics,
    fetchCarSalesAmount,
    fetchTransportSalesAmount,
    fetchBranchSales,
  ]);
  const data = [
    {
      name: "Page A",
      uv: 4000,
      pv: 2400,
      amt: 2400,
    },
    {
      name: "Page B",
      uv: 3000,
      pv: 1398,
      amt: 2210,
    },
    {
      name: "Page C",
      uv: 2000,
      pv: 9800,
      amt: 2290,
    },
    {
      name: "Page D",
      uv: 2780,
      pv: 3908,
      amt: 2000,
    },
    {
      name: "Page E",
      uv: 1890,
      pv: 4800,
      amt: 2181,
    },
    {
      name: "Page F",
      uv: 2390,
      pv: 3800,
      amt: 2500,
    },
    {
      name: "Page G",
      uv: 3490,
      pv: 4300,
      amt: 2100,
    },
  ];

  const featureButtons = [
    {
      icon: <UserOutlined />,
      title: "User & Permission Management",
      color: "#1890ff",
    },
    {
      icon: <BankOutlined />,
      title: "Company & Branch Management",
      color: "#722ed1",
    },
    {
      icon: <SettingOutlined />,
      title: "Car Settings & Management",
      color: "#52c41a",
    },
    {
      icon: <TruckOutlined />,
      title: "Transport Services",
      color: "#fa8c16",
    },
    {
      icon: <TeamOutlined />,
      title: "Customers & Suppliers",
      color: "#13c2c2",
    },
    {
      icon: <DollarCircleOutlined />,
      title: "Payments & Finance",
      color: "#eb2f96",
    },
    {
      icon: <FileTextOutlined />,
      title: "Policies & Agreements",
      color: "#faad14",
    },
  ];

  const quickStats = [
    {
      title: "Total Users",
      value: `${dashboard?.usersCount?.noOfUsers || "0"}`,
      icon: <TeamOutlined />,
      change: "+12%",
      color: "#1890ff",
    },
    {
      title: "No of waybills",
      value: `${
        dashboard?.approvedTransportPerformas?.noOfTransportPerforoma || "0"
      }`,
      icon: <CarOutlined />,
      change: "+8%",
      color: "#52c41a",
    },
    {
      title: "No of Customers",
      value: `${dashboard?.customersCount?.noOfCustomers || "0"}`,
      icon: <DollarCircleOutlined />,
      change: "+8%",
      color: "#52c41a",
    },
    {
      title: "Expense",
      value: "$34,567",
      icon: <DollarCircleOutlined />,
      change: "-8%",
      color: "#52c41a",
    },
    {
      title: "Not Settled Payments",
      value: "7",
      icon: <DollarCircleOutlined />,
      change: "+8%",
      color: "#52c41a",
    },
    {
      title: "Active Transport Services",
      value: "24",
      icon: <TruckOutlined />,
      change: "-2%",
      color: "#fa8c16",
    },
    {
      title: "Not finalized Orders",
      value: "6",
      icon: <ExceptionOutlined />,
      change: "+23%",
      color: "#722ed1",
    },
    {
      title: "Car Sold",
      value: "5",
      icon: <ExceptionOutlined />,
      change: "+23%",
      color: "#722ed1",
    },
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
      case "User & Permission Management":
        return [
          "Role",
          "RolePermission",
          "Permission",
          "TaskAction",
          "ControllerAction",
          "TaskController",
          "Employee",
        ];
      case "Company & Branch Management":
        return ["Company", "BusinessGroup", "Branch", "CompanyAccount"];
      case "Car Settings & Management":
        return [
          "Car",
          "CarBrand",
          "CarColor",
          "CarBodyType",
          "CarDriveType",
          "FuelType",
        ];
      case "Transport Services":
        return ["TransportPerforma","CarSale","CarPerforma"];
      case "Customers & Suppliers":
        return ["Customer", "Supplier"];
      case "Payments & Finance":
        return [
          
          "PaymentRequest",
          "PaymentMethod",
          "GRN",
          "Loan", 
          "RTGS",
          "BankStatement", 
          "PaymentRequestSettlement",
        ];
      case "Policies & Agreements":
        return ["SpecialInstruction", "CancellationPolicy", "TermAndCondition"];
      default:
        return [];
    }
  };

  const routeMap: Record<string, string> = {
    // User & Permission Management
    Role: "/role",
    RolePermission: "/rolepermission",
    Permission: "/permission",
    TaskAction: "/taskaction",
    ControllerAction: "/controlleraction",
    TaskController: "/taskcontroller",
    Employee: "/employee",

    // Company & Branch Management
    Company: "/company",
    BusinessGroup: "/bussinessgroup",
    Branch: "/branch",
    CompanyAccount: "/companyaccount",

    // Car Settings & Management
    Car: "/car",
    CarBrand: "/carBrand",
    CarColor: "/carcolor",
    CarBodyType: "/carbodytype",
    CarDriveType: "/cardrivetype",
    FuelType: "/fueltype",
    CarPerforma: "/carperforma",
    CarSale: "/carsale",

    // Transport Services
    TransportPerforma: "/transportperforma",

    // Customers & Suppliers
    Customer: "/customer",
    Supplier: "/supplier",


    // Payments & Finance
    PaymentMethod: "/paymentmethod",
    PaymentRequest: "/paymentrequest",
    GRN: "/grn",
    PaymentRequestSettlement: "/paymentrequestsettlement",
    BankStatement: "/bankstatement", 
    Loan: "/loan", 
    RTGS: "/rtgs",

    // Policies & Agreements
    SpecialInstruction: "/specialinstraction",
    CancellationPolicy: "/cancellationpolicy",
    TermAndCondition: "/termandcondtion",
  };

  const handleItemClick = (label: string) => {
    setActiveItem(label);
    const path = routeMap[label];
    if (path) {
      navigate(path);
    } else {
      console.warn(`No route found for: ${label}`);
    }
  };

  const FeatureItem = ({ label }: { label: string }) => {
    const { icon, color } = featureItemIconColorMap[label] || {
      icon: <UserOutlined />,
      color: "#000",
    };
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
          margin: "0 16px 16px 0",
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

  type Coordinate = {
    x: number;
    y: number;
  };

  type PieSectorData = {
    percent?: number;
    name?: string | number;
    midAngle?: number;
    middleRadius?: number;
    tooltipPosition?: Coordinate;
    value?: number;
    paddingAngle?: number;
    dataKey?: string;
    payload?: any;
  };

  type PieSectorDataItem = React.SVGProps<SVGPathElement> &
    Partial<SectorProps> &
    PieSectorData;

  const dataee = [
    { name: "Group A", value: 400 },
    { name: "Group B", value: 300 },
    { name: "Group C", value: 300 },
    { name: "Group D", value: 200 },
  ];

  const renderActiveShape = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    percent,
    value,
  }: PieSectorDataItem) => {
    const RADIAN = Math.PI / 180;
    const sin = Math.sin(-RADIAN * (midAngle ?? 1));
    const cos = Math.cos(-RADIAN * (midAngle ?? 1));
    const sx = (cx ?? 0) + ((outerRadius ?? 0) + 10) * cos;
    const sy = (cy ?? 0) + ((outerRadius ?? 0) + 10) * sin;
    const mx = (cx ?? 0) + ((outerRadius ?? 0) + 30) * cos;
    const my = (cy ?? 0) + ((outerRadius ?? 0) + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? "start" : "end";

    return (
      <g>
        <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
          {payload.name}
        </text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={(outerRadius ?? 0) + 6}
          outerRadius={(outerRadius ?? 0) + 10}
          fill={fill}
        />
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          textAnchor={textAnchor}
          fill="#333"
        >{`PV ${value}`}</text>
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#999"
        >
          {`(Rate ${((percent ?? 1) * 100).toFixed(2)}%)`}
        </text>
      </g>
    );
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: parseInt(localStorage.getItem("theme-font-size") || "14"),
          fontFamily:
            localStorage.getItem("theme-font-family") || "Arial, sans-serif",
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
                  <div
                    className="actions-title"
                    style={{ display: "flex", alignItems: "center" }}
                  >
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
                        style={{ marginLeft: "auto" }}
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
              <Card className="graph-container" style={{ width: "100%" }}>
                <Row gutter={[16, 16]} style={{ width: "100%" }}>
                  <Col xs={24} sm={12} md={12}>
                    <div style={{ width: "100%", overflow: "hidden" }}>
                      <BarChart
                        width={
                          window.innerWidth < 768 ? window.innerWidth - 40 : 500
                        }
                        height={300}
                        data={data}
                        margin={{
                          top: 5,
                          right: 30,
                          left: 20,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="pv"
                          fill="#f70505"
                          activeBar={<Rectangle fill="pink" stroke="blue" />}
                        />
                        <Bar
                          dataKey="uv"
                          fill="#2600ff"
                          activeBar={<Rectangle fill="gold" stroke="purple" />}
                        />
                      </BarChart>
                    </div>
                  </Col>
                  <Col xs={24} sm={12} md={12}>
                    <div style={{ width: "100%", overflow: "hidden" }}>
                      <PieChart
                        width={
                          window.innerWidth < 768 ? window.innerWidth - 40 : 400
                        }
                        height={300}
                      >
                        <Pie
                          activeShape={renderActiveShape}
                          data={dataee}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        />
                      </PieChart>
                    </div>
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </motion.div>
      </div>
    </ConfigProvider>
  );
};

const mapStateToProps = (state: any) => ({
  dashboard: state.DASHBOARD_REDUCER,
  loading: state.DASHBOARD_REDUCER.loading,
});

const mapActionsToProps = {
  fetchApprovedTransportPerformas:
    actionCreators.fetchApprovedTransportPerformas,
  fetchClientApprovedTransportPerformas:
    actionCreators.fetchClientApprovedTransportPerformas,
  fetchClientApprovedCarPerformas:
    actionCreators.fetchClientApprovedCarPerformas,
  fetchClientApprovedCarSales: actionCreators.fetchClientApprovedCarSales,
  fetchUsersCount: actionCreators.fetchUsersCount,
  fetchCustomersCount: actionCreators.fetchCustomersCount,
  fetchGRNStatistics: actionCreators.fetchGRNStatistics,
  fetchCarSalesAmount: actionCreators.fetchCarSalesAmount,
  fetchTransportSalesAmount: actionCreators.fetchTransportSalesAmount,
  fetchBranchSales: actionCreators.fetchBranchSales,
};

export default connect(mapStateToProps, mapActionsToProps)(Dashboard);
