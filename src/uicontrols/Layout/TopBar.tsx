import React, { useEffect, useState } from "react";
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
  Button,
  Tag,
  Spin,
  Divider,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  UserOutlined,
  BellOutlined,
  SettingOutlined,
  LogoutOutlined,
  EyeOutlined,
  CheckCircleOutlined,
  NotificationOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import { authActions } from "../../state/actionCreators/authActions";
import { useAppDispatch, useAppSelector } from "../../state/store/hooks";
import { fileUrl } from "../../AppURI";
import { connect } from "react-redux";
import * as notificationActionCreators from "../../state/actionCreators/notificationActions";

const { Title, Text } = Typography;

// Add Notification interface
interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "error" | "success";
  isRead: boolean;
  createdAt: string;
  createdBy?: string;
  relatedEntity?: string;
  relatedEntityId?: string;
}

interface UserData {
  id: string;
  username: string;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  profilePictureUrl?: string;
  roles: string[];
  isActive: boolean;
  isVerified: boolean;
}

interface TopBarProps {
  fetchNotifications: (
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
  fetchUnreadCount: (
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
  markAsRead: (
    notificationId: string,
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
  markAllAsRead: (
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
}

const TopBar: React.FC<TopBarProps> = ({
  fetchNotifications,
  fetchUnreadCount,
  markAsRead,
  markAllAsRead,
}) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const dispatch = useAppDispatch();

  // Get notifications from Redux store with safe access
  const notificationState = useAppSelector((state: any) => state.notification);

  // Safe defaults if notification state is undefined
  const notifications: Notification[] = notificationState?.notifications || [];
  const unreadCount: number = notificationState?.unreadCount || 0;
  const loading: boolean = notificationState?.loading || false;

  // Get user data from localStorage
  const getUserFromLocalStorage = (): UserData | null => {
    try {
      const userData = localStorage.getItem("user");
      if (userData) {
        return JSON.parse(userData);
      }
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error);
    }
    return null;
  };

  const user = getUserFromLocalStorage();

  // Get the first role from the roles array
  const getRoleName = () => {
    if (user?.roles && user.roles.length > 0) {
      return user.roles[0];
    }
    return null;
  };

  const roleName = getRoleName();

  // Format: FullName (Role)
  const getUserDisplayName = () => {
    if (user?.fullName) {
      return roleName ? `${user.fullName} (${roleName})` : user.fullName;
    }
    return user?.username || "User";
  };

  const userDisplayName = getUserDisplayName();

  // Load notifications on component mount
  useEffect(() => {
    fetchNotifications(
      () => console.log("Notifications loaded"),
      (error) => console.error("Failed to load notifications:", error)
    );

    fetchUnreadCount(
      () => console.log("Unread count loaded"),
      (error) => console.error("Failed to load unread count:", error)
    );
  }, [fetchNotifications, fetchUnreadCount]);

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

  const handleMarkAsRead = (notificationId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    markAsRead(
      notificationId,
      () => console.log("Notification marked as read"),
      (error) => console.error("Failed to mark as read:", error)
    );
  };

  const handleMarkAllAsRead = () => {
    markAllAsRead(
      () => console.log("All notifications marked as read"),
      (error) => console.error("Failed to mark all as read:", error)
    );
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read when clicked
    if (!notification.isRead) {
      handleMarkAsRead(notification.id);
    }

    // Navigate based on notification type
    if (notification.relatedEntity === "leave") {
      navigate("/leave-requests");
    } else if (notification.relatedEntity === "timesheet") {
      navigate("/timesheets");
    } else {
      navigate("/notifications");
    }
  };

  // Get latest 3 notifications
  const latestNotifications = notifications.slice(0, 3);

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
          label: "Branch",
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

  const notificationContent = (
    <Card
      style={{ width: 350, maxHeight: 400, overflow: "auto" }}
      title={
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>Notifications</span>
          {unreadCount > 0 && (
            <Button
              type="link"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={handleMarkAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </div>
      }
    >
      <Spin spinning={loading}>
        {latestNotifications.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px", color: "#999" }}>
            <NotificationOutlined style={{ fontSize: 24, marginBottom: 8 }} />
            <div>No notifications</div>
          </div>
        ) : (
          <List
            dataSource={latestNotifications}
            renderItem={(notification: Notification) => (
              <List.Item
                style={{
                  cursor: "pointer",
                  padding: "8px 0",
                  backgroundColor: notification.isRead
                    ? "transparent"
                    : "#f0f8ff",
                  borderRadius: 6,
                  marginBottom: 4,
                }}
                onClick={() => handleNotificationClick(notification)}
              >
                <List.Item.Meta
                  title={
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <Text strong style={{ fontSize: 13, flex: 1 }}>
                        {notification.title}
                      </Text>
                      {!notification.isRead && (
                        <Button
                          type="text"
                          size="small"
                          icon={<CheckCircleOutlined />}
                          onClick={(e) => handleMarkAsRead(notification.id, e)}
                          style={{ marginLeft: 8 }}
                        />
                      )}
                    </div>
                  }
                  description={
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {notification.message}
                      </Text>
                      <div
                        style={{ fontSize: 11, color: "#999", marginTop: 4 }}
                      >
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        )}

        {notifications.length > 3 && (
          <>
            <Divider style={{ margin: "12px 0" }} />
            <div style={{ textAlign: "center" }}>
              <Button
                type="link"
                icon={<EyeOutlined />}
                onClick={() => navigate("/notifications")}
              >
                View all notifications
              </Button>
            </div>
          </>
        )}
      </Spin>
    </Card>
  );

  // Get avatar source - use fileUrl if profile picture exists
  const getAvatarSrc = () => {
    if (user?.profilePictureUrl) {
      return `${fileUrl}${user.profilePictureUrl}`;
    }
    return undefined;
  };

  return (
    <div className="subtopholder">
      <Title level={4} style={{ margin: 20, color: "#fff" }}>
        Finance Management
      </Title>

      <Space size="large">
        {/* User Display Name */}
        <div
          style={{
            textAlign: "right",
            marginRight: 16,
            cursor: "default",
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#fff",
            }}
          >
            {userDisplayName}
          </div>
        </div>

        {/* Notification Icon */}
        <Popover
          content={notificationContent}
          title={null}
          trigger="click"
          placement="bottomRight"
        >
          <Badge count={unreadCount} offset={[-5, 5]}>
            <BellOutlined
              style={{
                fontSize: 20,
                cursor: "pointer",
                color: "#fff",
              }}
            />
          </Badge>
        </Popover>

        {/* Avatar with Dropdown */}
        <Dropdown
          overlay={profileMenu}
          trigger={["click"]}
          placement="bottomRight"
        >
          <Avatar
            size={40}
            icon={<UserOutlined />}
            src={getAvatarSrc()}
            style={{
              cursor: "pointer",
              backgroundColor: user?.profilePictureUrl
                ? "transparent"
                : "#1890ff",
            }}
          />
        </Dropdown>
      </Space>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  fetchNotifications: notificationActionCreators.fetchNotifications,
  fetchUnreadCount: notificationActionCreators.fetchUnreadCount,
  markAsRead: notificationActionCreators.markAsRead,
  markAllAsRead: notificationActionCreators.markAllAsRead,
};

export default connect(mapStateToProps, mapActionsToProps)(TopBar);
