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
  HomeOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../context/AuthContext";
import { authActions } from "../../state/actionCreators/authActions";
import { useAppDispatch, useAppSelector } from "../../state/store/hooks";
import { fileUrl } from "../../AppURI";
import { connect } from "react-redux";
import * as notificationActionCreators from "../../state/actionCreators/notificationActions";

const { Title, Text } = Typography;

interface Notification {
  id: string;
  title: string;
  message: string;
  notificationType: "info" | "warning" | "error" | "success";
  isRead: boolean;
  createdAt?: string;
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
    ids: string[],
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
  notifications: Notification[];
  loading: boolean;
  unreadCount: number;
}

const TopBar: React.FC<TopBarProps> = ({
  fetchNotifications,
  fetchUnreadCount,
  markAsRead,
  markAllAsRead,
  notifications,
  loading,
  unreadCount,
}) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const dispatch = useAppDispatch();
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Get user
  const user: UserData | null = (() => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  })();

  const roleName = user?.roles?.[0] || null;
  const userDisplayName = user?.fullName
    ? roleName
      ? `${user.fullName} (${roleName})`
      : user.fullName
    : user?.username || "User";

  useEffect(() => {
    fetchNotifications(
      () => {},
      (err) => console.error(err)
    );
    fetchUnreadCount(
      () => {},
      (err) => console.error(err)
    );
  }, [fetchNotifications, fetchUnreadCount]);

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      dispatch(authActions.logout());
      localStorage.clear();
      navigate("/login");
    }
  };

  const handleMarkAsRead = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    markAsRead(
      id,
      () => {},
      (err) => console.error(err)
    );
  };

  const handleMarkAllAsRead = () => {
    const unreadIds = notifications.filter((n) => !n.isRead).map((n) => n.id);
    if (!unreadIds.length) return;
    markAllAsRead(
      unreadIds,
      () => {},
      (err) => console.error(err)
    );
  };

  const handleViewAllNotifications = () => {
    setNotificationOpen(false);
    navigate("/notfications");
  };

  const latestNotifications = notifications.slice(0, 3);

  // Profile menu (hover)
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
        { type: "divider" },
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
      style={{ width: 320, maxHeight: 400, overflow: "hidden" }}
      title={
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontWeight: 600 }}>Notifications</span>
          {unreadCount > 0 && (
            <Button type="link" size="small" onClick={handleMarkAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>
      }
      bodyStyle={{ padding: 0 }}
      actions={[
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={handleViewAllNotifications}
          style={{ width: "100%", fontWeight: 500 }}
        >
          View All Notifications
        </Button>,
      ]}
    >
      <Spin spinning={loading}>
        {latestNotifications.length === 0 ? (
          <div style={{ textAlign: "center", padding: 20, color: "#999" }}>
            <NotificationOutlined style={{ fontSize: 24, marginBottom: 8 }} />
            <div>No notifications</div>
          </div>
        ) : (
          <div style={{ maxHeight: 300, overflow: "auto" }}>
            <List
              dataSource={latestNotifications}
              renderItem={(notification) => (
                <List.Item
                  key={notification.id}
                  style={{
                    cursor: "pointer",
                    padding: "12px 16px",
                    backgroundColor: notification.isRead
                      ? "transparent"
                      : "#f0f8ff",
                    borderBottom: "1px solid #f0f0f0",
                    margin: 7,
                  }}
                  onClick={() =>
                    !notification.isRead && handleMarkAsRead(notification.id)
                  }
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
                        <Text strong style={{ fontSize: 13, lineHeight: 1.4 }}>
                          {notification.title}
                        </Text>
                        {!notification.isRead && (
                          <Button
                            type="text"
                            size="small"
                            icon={
                              <CheckCircleOutlined
                                style={{ color: "#52c41a" }}
                              />
                            }
                            onClick={(e) =>
                              handleMarkAsRead(notification.id, e)
                            }
                            style={{ marginLeft: 8, flexShrink: 0 }}
                          />
                        )}
                      </div>
                    }
                    description={
                      <Text
                        style={{
                          fontSize: 12,
                          color: "#666",
                          lineHeight: 1.4,
                          marginTop: 4,
                          display: "block",
                        }}
                      >
                        {notification.message}
                      </Text>
                    }
                  />
                  {notification.createdAt && (
                    <div style={{ marginTop: 4 }}>
                      <Text type="secondary" style={{ fontSize: 11 }}>
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </Text>
                    </div>
                  )}
                </List.Item>
              )}
            />
          </div>
        )}
      </Spin>
    </Card>
  );

  const getAvatarSrc = () =>
    user?.profilePictureUrl ? `${fileUrl}${user.profilePictureUrl}` : undefined;

  return (
    <div className="subtopholder">
      <Title level={4} style={{ margin: 20, color: "#fff" }}>
        Finance Management
      </Title>
      <Space size="large">
        <div style={{ textAlign: "right", marginRight: 16, cursor: "default" }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>
            {userDisplayName}
          </div>
        </div>

        <Popover
          content={notificationContent}
          trigger="click"
          placement="bottomRight"
          open={notificationOpen}
          onOpenChange={setNotificationOpen}
        >
          <Badge count={unreadCount} offset={[-5, 5]}>
            <BellOutlined
              style={{ fontSize: 20, cursor: "pointer", color: "#fff" }}
            />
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

const mapStateToProps = (state: any) => {
  const notificationState = state.NOTIFICATION_REDUCER || {
    entities: {},
    activeIds: [],
    loading: false,
    unreadCount: 0,
  };

  return {
    notifications:
      notificationState.activeIds
        ?.map((id: string) => notificationState.entities[id])
        ?.filter(Boolean) || [],
    loading: notificationState.loading || false,
    unreadCount: notificationState.unreadCount || 0,
  };
};

const mapActionsToProps = {
  fetchNotifications: notificationActionCreators.fetchNotifications,
  fetchUnreadCount: notificationActionCreators.fetchUnreadCount,
  markAsRead: notificationActionCreators.markAsRead,
  markAllAsRead: notificationActionCreators.markAllAsRead,
};

export default connect(mapStateToProps, mapActionsToProps)(TopBar);
