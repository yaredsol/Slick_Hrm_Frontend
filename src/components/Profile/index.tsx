"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Avatar,
  Upload,
  message,
  Spin,
  Alert,
  Divider,
  Typography,
} from "antd";
import { UserOutlined, UploadOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { useAuth, User } from "../../context/AuthContext";
import { authApi } from "../../state/actionCreators/Api"; // Adjust the import path as needed

const { Title, Text } = Typography;

// ✅ Function to load theme from localStorage and apply as CSS variables
const applyThemeFromLocalStorage = () => {
  const fontSize = localStorage.getItem("theme-font-size") || "14";
  const textColor = localStorage.getItem("theme-text-color") || "#000000";
  const bgColor = localStorage.getItem("theme-bg-color") || "#ffffff";
  const fontFamily = localStorage.getItem("theme-font-family") || "Arial";

  document.documentElement.style.setProperty(
    "--app-font-size",
    fontSize + "px"
  );
  document.documentElement.style.setProperty("--app-text-color", textColor);
  document.documentElement.style.setProperty("--app-bg-color", bgColor);
  document.documentElement.style.setProperty("--app-font-family", fontFamily);
};

const ProfileEditPage: React.FC = () => {
  const { user, setAuth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<"success" | "error" | null>(null);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();

  useEffect(() => {
    applyThemeFromLocalStorage();
  }, []);

  // Extract first and last name from fullName
  const extractNamesFromFullName = (fullName: string) => {
    const names = fullName.split(' ');
    return {
      firstName: names[0] || '',
      lastName: names.slice(1).join(' ') || ''
    };
  };

  // Prefill form with user data
  useEffect(() => {
    if (user) {
      const names = user.fullName ? extractNamesFromFullName(user.fullName) : { firstName: '', lastName: '' };
      
      profileForm.setFieldsValue({
        firstName: names.firstName,
        lastName: names.lastName,
        username: user.username,
        email: user.email,
      });
    }
  }, [user, profileForm]);

  // Submit profile changes
  const handleUpdateProfile = async (values: any) => {
    setLoading(true);
    setAlertMessage(null);
    
    try {
      // Since I don't see a specific profile update endpoint in your API,
      // we'll need to check what endpoints are available for updating user data
      // For now, I'll use a generic approach
      
      // If you have a user update endpoint, it would look something like this:
      // const response = await authApi().updateProfile(user!.id, values);
      
      // For demonstration, I'll simulate a successful update
      setTimeout(() => {
        setAlertMessage("Profile updated successfully!");
        setAlertType("success");
        
        // Update the user context with new values
        const updatedUser: User = { 
          ...user!, 
          username: values.username,
          email: values.email,
          fullName: `${values.firstName || ''} ${values.lastName || ''}`.trim()
        };
        
        setAuth(updatedUser);
        setLoading(false);
      }, 1000);
      
    } catch (err: any) {
      setAlertMessage(err.message || "Something went wrong.");
      setAlertType("error");
      setLoading(false);
    }
  };

  // Handle password change
  const handleChangePassword = async (values: any) => {
    if (values.newPassword !== values.confirmPassword) {
      setAlertMessage("New passwords don't match!");
      setAlertType("error");
      return;
    }

    setPasswordLoading(true);
    setAlertMessage(null);
    
    try {
      // Use your auth API for password change
      // This would typically be something like:
      // const response = await authApi().changePassword(values.currentPassword, values.newPassword);
      
      // For demonstration, I'll simulate a successful password change
      setTimeout(() => {
        setAlertMessage("Password changed successfully!");
        setAlertType("success");
        passwordForm.resetFields();
        setPasswordLoading(false);
      }, 1000);
      
    } catch (err: any) {
      setAlertMessage(err.message || "Something went wrong.");
      setAlertType("error");
      setPasswordLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--app-bg-color)",
        color: "var(--app-text-color)",
        fontFamily: "var(--app-font-family)",
        fontSize: "var(--app-font-size)",
        minHeight: "100vh",
        padding: "24px",
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <Title level={2} style={{ textAlign: "center", color: "var(--app-text-color)", marginBottom: 24 }}>
          Edit Profile
        </Title>
        
        {alertMessage && (
          <Alert
            message={alertMessage}
            type={alertType!}
            showIcon
            closable
            onClose={() => setAlertMessage(null)}
            style={{ marginBottom: 24 }}
          />
        )}
        
        <Card
          style={{
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
          }}
        >
          <Spin spinning={loading || passwordLoading}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <Avatar
                size={80}
                icon={<UserOutlined />}
                style={{ marginBottom: 16, backgroundColor: '#1890ff' }}
              />
              <div>
                <Upload showUploadList={false} beforeUpload={() => false}>
                  <Button icon={<UploadOutlined />}>Change Picture</Button>
                </Upload>
              </div>
              <Text strong style={{ display: "block", marginTop: 8, fontSize: "16px" }}>
                {user?.fullName}
              </Text>
              <Text type="secondary">@{user?.username}</Text>
              <Text type="secondary" style={{ display: "block", marginTop: 4 }}>
                {user?.email}
              </Text>
            </div>

            {/* Profile Form */}
            <Form form={profileForm} layout="vertical" onFinish={handleUpdateProfile}>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 300px" }}>
                  <Form.Item
                    label="First Name"
                    name="firstName"
                    rules={[{ required: true, message: "Please enter your first name" }]}
                  >
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </div>
                <div style={{ flex: "1 1 300px" }}>
                  <Form.Item
                    label="Last Name"
                    name="lastName"
                    rules={[{ required: true, message: "Please enter your last name" }]}
                  >
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </div>
              </div>

              <Form.Item
                label="Username"
                name="username"
                rules={[{ required: true, message: "Please enter your username" }]}
              >
                <Input prefix={<UserOutlined />} />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[{ type: "email", required: true, message: "Please enter a valid email" }]}
              >
                <Input prefix={<MailOutlined />} disabled />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block loading={loading}>
                  Save Changes
                </Button>
              </Form.Item>
            </Form>
            
            <Divider />
            
            <Title level={4}>Change Password</Title>
            
            <Form form={passwordForm} layout="vertical" onFinish={handleChangePassword}>
              <Form.Item
                label="Current Password"
                name="currentPassword"
                rules={[{ required: true, message: "Please enter your current password" }]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item
                label="New Password"
                name="newPassword"
                rules={[
                  { required: true, message: "Please enter your new password" },
                  {
                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                    message: "Password must include uppercase, lowercase, and a number.",
                  },
                  { min: 6, message: "Password must be at least 6 characters." },
                ]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item
                label="Confirm New Password"
                name="confirmPassword"
                rules={[{ required: true, message: "Please confirm your new password" }]}
              >
                <Input.Password prefix={<LockOutlined />} />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit" block loading={passwordLoading}>
                  Change Password
                </Button>
              </Form.Item>
            </Form>
          </Spin>
        </Card>
      </div>
    </div>
  );
};

export default ProfileEditPage;