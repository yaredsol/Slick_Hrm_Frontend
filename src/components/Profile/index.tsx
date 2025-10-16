"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Avatar,
  Upload,
  Spin,
  Typography,
  notification,
} from "antd";
import { UserOutlined, UploadOutlined, MailOutlined } from "@ant-design/icons";
import { useAuth, User } from "../../context/AuthContext";
import { connect } from "react-redux";
import * as actionCreators from "../../state/actionCreators/employeeAction";
import { fileUrl } from "../../AppURI";

const { Title, Text } = Typography;

type SuccessCallback = (message?: string) => void;
type ErrorCallback = (error: string) => void;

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

interface ProfileEditPageProps {
  fetchEmployeeById: (
    onSuccess: (data: any) => void,
    onError: ErrorCallback
  ) => Promise<void>;
  updateEmployeeProfile: (
    formData: FormData,
    onSuccess: SuccessCallback,
    onError: ErrorCallback
  ) => Promise<void>;
}

const ProfileEditPageComponent: React.FC<ProfileEditPageProps> = ({
  fetchEmployeeById,
  updateEmployeeProfile,
}) => {
  const { user, setAuth } = useAuth();
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [profileForm] = Form.useForm();

  useEffect(() => {
    applyThemeFromLocalStorage();
  }, []);

  // Prefill form with user context data
  useEffect(() => {
    if (user) {
      const names = user.fullName
        ? extractNamesFromFullName(user.fullName)
        : { firstName: "", lastName: "" };

      profileForm.setFieldsValue({
        firstName: names.firstName,
        lastName: names.lastName,
        username: user.username,
        email: user.email,
      });
    }
  }, [user, profileForm]);

  const extractNamesFromFullName = (fullName: string) => {
    const names = fullName.split(" ");
    return {
      firstName: names[0] || "",
      lastName: names.slice(1).join(" ") || "",
    };
  };

  // Handle file selection
  const handleFileSelect = (file: File) => {
    const isValidType =
      file.type === "image/jpeg" ||
      file.type === "image/png" ||
      file.type === "image/jpg";

    if (!isValidType) {
      notification.error({
        message: "Invalid File Type",
        description: "Please select only JPG or PNG files.",
      });
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      notification.error({
        message: "File Too Large",
        description: "Please select a file smaller than 5MB.",
      });
      return false;
    }

    setSelectedFile(file);
    return false;
  };

  // Handle profile picture update
  const handleUpdateProfilePicture = async () => {
    if (!selectedFile) {
      notification.warning({
        message: "No File Selected",
        description: "Please select a profile picture first.",
      });
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      await updateEmployeeProfile(
        formData,
        (message) => {
          notification.success({
            message: "Success",
            description: message || "Profile picture updated successfully!",
          });

          // Navigate to dashboard immediately after success
          window.location.href = "/dashboard";
        },
        (error: any) => {
          notification.error({
            message: "Error",
            description:
              error || "Failed to update profile picture. Please try again.",
          });
          setLoading(false);
        }
      );
    } catch (err: any) {
      notification.error({
        message: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
      setLoading(false);
    }
  };

  // Get avatar source - use fileUrl if profile picture exists, otherwise show icon
  const getAvatarSrc = () => {
    if (user?.profilePictureUrl) {
      return `${fileUrl}${user.profilePictureUrl}`;
    }
    return undefined; // This will make Avatar show the icon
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
        <Title
          level={2}
          style={{
            textAlign: "center",
            color: "var(--app-text-color)",
            marginBottom: 24,
          }}
        >
          Edit Profile Picture
        </Title>

        <Card
          style={{
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.5)",
          }}
        >
          <Spin spinning={loading}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              {/* Avatar only - shows profile picture if exists, otherwise shows icon */}
              <Avatar
                size={120}
                src={getAvatarSrc()}
                icon={!user?.profilePictureUrl ? <UserOutlined /> : undefined}
                style={{
                  marginBottom: 16,
                  backgroundColor: user?.profilePictureUrl
                    ? "transparent"
                    : "#1890ff",
                  border: "2px solid #1890ff",
                }}
              />

              {/* Upload Component */}
              <div style={{ marginBottom: 16 }}>
                <Upload
                  beforeUpload={handleFileSelect}
                  showUploadList={false}
                  accept=".jpg,.jpeg,.png"
                >
                  <Button
                    icon={<UploadOutlined />}
                    type="default"
                    disabled={loading}
                  >
                    Select Profile Picture (JPG/PNG only)
                  </Button>
                </Upload>
                <div style={{ marginTop: 8 }}>
                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    Max file size: 5MB | Supported formats: JPG, PNG
                  </Text>
                </div>
              </div>

              {selectedFile && (
                <div style={{ marginBottom: 16 }}>
                  <Button
                    type="primary"
                    loading={loading}
                    onClick={handleUpdateProfilePicture}
                    style={{ marginRight: 8 }}
                  >
                    Update Profile Picture
                  </Button>
                  <Button
                    onClick={() => setSelectedFile(null)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                </div>
              )}

              <Text
                strong
                style={{ display: "block", marginTop: 8, fontSize: "18px" }}
              >
                {user?.fullName}
              </Text>
              <Text type="secondary" style={{ fontSize: "14px" }}>
                @{user?.username}
              </Text>
              <Text
                type="secondary"
                style={{ display: "block", marginTop: 4, fontSize: "14px" }}
              >
                {user?.email}
              </Text>
            </div>

            {/* Read-only Profile Information */}
            <Form form={profileForm} layout="vertical" disabled>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 300px" }}>
                  <Form.Item label="First Name" name="firstName">
                    <Input
                      prefix={<UserOutlined />}
                      placeholder="First Name"
                      readOnly
                    />
                  </Form.Item>
                </div>
                <div style={{ flex: "1 1 300px" }}>
                  <Form.Item label="Last Name" name="lastName">
                    <Input
                      prefix={<UserOutlined />}
                      placeholder="Last Name"
                      readOnly
                    />
                  </Form.Item>
                </div>
              </div>

              <Form.Item label="Username" name="username">
                <Input
                  prefix={<UserOutlined />}
                  placeholder="Username"
                  readOnly
                />
              </Form.Item>

              <Form.Item label="Email" name="email">
                <Input prefix={<MailOutlined />} placeholder="Email" readOnly />
              </Form.Item>

              <Form.Item>
                <Button
                  type="default"
                  onClick={() => (window.location.href = "/dashboard")}
                  block
                  disabled={loading}
                >
                  Back to Dashboard
                </Button>
              </Form.Item>
            </Form>
          </Spin>
        </Card>
      </div>
    </div>
  );
};

const mapStateToProps = (state: any) => ({});

const mapActionsToProps = {
  fetchEmployeeById: actionCreators.fetchEmployeeById,
  updateEmployeeProfile: actionCreators.updateEmployeeProfile,
};

export default connect(
  mapStateToProps,
  mapActionsToProps
)(ProfileEditPageComponent);
