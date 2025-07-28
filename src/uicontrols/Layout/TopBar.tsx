import React from "react";
import {
  Typography,
  Space,
  Avatar,
  Dropdown,
  Menu,
  Badge,
  Popover,
  List,
  Card,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  UserOutlined,
  BellOutlined,
  SettingOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import { authActions } from "../../state/actionCreators/authActions";
import { useAppDispatch } from "../../state/store/hooks";

const { Title } = Typography;

const TopBar: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.warn("Logout error", err);
    } finally {
      dispatch(authActions.logout());
      localStorage.clear();
      navigate("/login");
    }
  };
  const profileMenu = (
    <Menu
      items={[
        {
          key: "profile",
          icon: <UserOutlined />,
          label: "View Profile",
          onClick: () => navigate("/profile"),
        },
        {
          key: "branch",
          icon: <SettingOutlined />,
          label: "branch",
          onClick: () => navigate("/branch"),
        },
        {
          type: "divider",
        },
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: "Logout",
          danger: true,
          onClick: handleLogout,
        },
      ]}
    />
  );

  const notifications = [
    { id: 1, message: "New leave request submitted", time: "2h ago" },
    { id: 2, message: "Timesheet approval pending", time: "5h ago" },
    { id: 3, message: "Team meeting scheduled", time: "1d ago" },
  ];

  const notificationContent = (
    <Card className="notficationholder">
      <List
        dataSource={notifications}
        renderItem={(item) => (
          <List.Item
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/notifications")}
          >
            <List.Item.Meta title={item.message} description={item.time} />
          </List.Item>
        )}
      />
    </Card>
  );

  return (
    <div className="subtopholder">
      <Title level={4} style={{ margin: 20 }}>
        Finance Management
      </Title>

      <Space size="large">
        <Popover
          content={notificationContent}
          title="Notifications"
          trigger="click"
          placement="bottomRight"
        >
          <Badge count={notifications.length} offset={[-5, 5]}>
            <BellOutlined style={{ fontSize: 20, cursor: "pointer" }} />
          </Badge>
        </Popover>

        <Dropdown
          overlay={profileMenu}
          trigger={["hover"]}
          placement="bottomRight"
        >
          <Avatar
            size={40}
            icon={<UserOutlined />}
            src="https://via.placeholder.com/40"
            style={{ cursor: "pointer", marginTop: "-10px" }}
          />
        </Dropdown>
      </Space>
    </div>
  );
};

export default TopBar;
