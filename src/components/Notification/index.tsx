import React, { useEffect } from "react";
import {
  Card,
  List,
  Button,
  Typography,
  Tag,
  Spin,
  Empty,
  Space,
  Breadcrumb,
} from "antd";
import { connect } from "react-redux";
import * as notificationActionCreators from "../../state/actionCreators/notificationActions";
import {
  CheckCircleOutlined,
  CheckOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

interface Notification {
  id: string;
  title: string;
  message: string;
  notificationType: "info" | "warning" | "error" | "success";
  isRead: boolean;
  createdAt?: string;
}

interface NotificationsProps {
  notifications: Notification[];
  loading: boolean;
  unreadCount: number;
  fetchNotifications: (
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
}

const Notifications: React.FC<NotificationsProps> = ({
  notifications,
  loading,
  unreadCount,
  fetchNotifications,
  markAsRead,
  markAllAsRead,
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications(
      () => {},
      (err) => console.error(err)
    );
  }, [fetchNotifications]);

  const handleMarkAsRead = (id: string) => {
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

  const breadcrumbItems = [
    {
      title: (
        <>
          <HomeOutlined />
          <span>Home</span>
        </>
      ),
      onClick: () => navigate("/dashboard"),
    },
    {
      title: "Notifications",
    },
  ];

  return (
    <div className="appcontainer" style={{ padding: 24 }}>
      <Card
        title={
          <div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "bold",
                marginBottom: "8px",
              }}
            >
              NOTIFICATIONS
            </div>
            <Breadcrumb items={breadcrumbItems} style={{ cursor: "pointer" }} />
          </div>
        }
        extra={
          unreadCount > 0 && (
            <Button
              type="primary"
              icon={<CheckOutlined />}
              onClick={handleMarkAllAsRead}
            >
              Mark all as read ({unreadCount})
            </Button>
          )
        }
      >
        <Spin spinning={loading}>
          {notifications.length === 0 ? (
            <Empty description="No notifications" />
          ) : (
            <List
              dataSource={notifications}
              renderItem={(notification) => (
                <Card
                  key={notification.id}
                  size="small"
                  style={{
                    marginBottom: 16,
                    borderLeft: `4px solid ${
                      notification.notificationType === "error"
                        ? "#ff4d4f"
                        : notification.notificationType === "warning"
                        ? "#faad14"
                        : notification.notificationType === "success"
                        ? "#52c41a"
                        : "#1890ff"
                    }`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          marginBottom: 8,
                        }}
                      >
                        <Tag
                          color={
                            notification.notificationType === "error"
                              ? "red"
                              : notification.notificationType === "warning"
                              ? "orange"
                              : notification.notificationType === "success"
                              ? "green"
                              : "blue"
                          }
                        >
                          {notification.notificationType}
                        </Tag>
                        <Text strong style={{ fontSize: "16px" }}>
                          {notification.title}
                        </Text>
                        {!notification.isRead && <Tag color="blue">New</Tag>}
                      </div>
                      <Text style={{ display: "block", marginBottom: 8 }}>
                        {notification.message}
                      </Text>
                      {notification.createdAt && (
                        <Text type="secondary" style={{ fontSize: "12px" }}>
                          {new Date(notification.createdAt).toLocaleString()}
                        </Text>
                      )}
                    </div>
                    {!notification.isRead && (
                      <Button
                        type="link"
                        icon={<CheckCircleOutlined />}
                        onClick={() => handleMarkAsRead(notification.id)}
                      >
                        Mark as read
                      </Button>
                    )}
                  </div>
                </Card>
              )}
            />
          )}
        </Spin>
      </Card>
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
  markAsRead: notificationActionCreators.markAsRead,
  markAllAsRead: notificationActionCreators.markAllAsRead,
};

export default connect(mapStateToProps, mapActionsToProps)(Notifications);
