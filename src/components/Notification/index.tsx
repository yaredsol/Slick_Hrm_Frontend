import React, { useEffect } from "react";
import { Card, List, Button, Typography, Space, Tag, Spin, Empty } from "antd";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  CheckCircleOutlined,
  EyeOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import * as notificationActionCreators from "../../state/actionCreators/notificationActions";

const { Title, Text } = Typography;

interface NotificationsProps {
  notifications: any[];
  loading: boolean;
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
    onSuccess: () => void,
    onError: (error: string) => void
  ) => Promise<void>;
}

const Notifications: React.FC<NotificationsProps> = ({
  notifications,
  loading,
  fetchNotifications,
  markAsRead,
  markAllAsRead,
}) => {
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications(
      () => console.log("Notifications loaded"),
      (error) => console.error("Failed to load notifications:", error)
    );
  }, [fetchNotifications]);

  const handleMarkAsRead = (notificationId: string) => {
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

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div style={{ padding: 24 }}>
      <Card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Title level={3}>Notifications</Title>
          {unreadCount > 0 && (
            <Button
              type="primary"
              icon={<CheckOutlined />}
              onClick={handleMarkAllAsRead}
            >
              Mark all as read ({unreadCount})
            </Button>
          )}
        </div>

        <Spin spinning={loading}>
          {notifications.length === 0 ? (
            <Empty description="No notifications" />
          ) : (
            <List
              dataSource={notifications}
              renderItem={(notification) => (
                <List.Item
                  style={{
                    padding: "16px 0",
                    backgroundColor: notification.isRead
                      ? "transparent"
                      : "#f0f8ff",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                  actions={[
                    !notification.isRead && (
                      <Button
                        type="link"
                        icon={<CheckCircleOutlined />}
                        onClick={() => handleMarkAsRead(notification.id)}
                      >
                        Mark as read
                      </Button>
                    ),
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Tag
                        color={
                          notification.type === "error"
                            ? "red"
                            : notification.type === "warning"
                            ? "orange"
                            : notification.type === "success"
                            ? "green"
                            : "blue"
                        }
                      >
                        {notification.type}
                      </Tag>
                    }
                    title={
                      <Space>
                        <Text strong>{notification.title}</Text>
                        {!notification.isRead && <Tag color="blue">New</Tag>}
                      </Space>
                    }
                    description={
                      <div>
                        <Text>{notification.message}</Text>
                        <div
                          style={{ marginTop: 8, color: "#999", fontSize: 12 }}
                        >
                          {new Date(notification.createdAt).toLocaleString()}
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </Spin>
      </Card>
    </div>
  );
};

const mapStateToProps = (state: any) => ({
  notifications: state.notification.notifications,
  loading: state.notification.loading,
});

const mapActionsToProps = {
  fetchNotifications: notificationActionCreators.fetchNotifications,
  markAsRead: notificationActionCreators.markAsRead,
  markAllAsRead: notificationActionCreators.markAllAsRead,
};

export default connect(mapStateToProps, mapActionsToProps)(Notifications);
