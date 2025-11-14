import React, { useEffect, useState } from "react";
import { Form, Input, Button, Alert } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth, User } from "../../context/AuthContext";
import { userService } from "../../auth/user-services";
import LoadingOverlay from "../../uicontrols/Loading/LoadingOverlay";

import { Typography } from "antd";
const { Link } = Typography;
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

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, setAuth } = useAuth();

  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<"success" | "error" | null>(null);
  const [isForgotPassword, setIsForgotPassword] = useState(false);

  const [loginForm] = Form.useForm();
  const [forgotForm] = Form.useForm();

  useEffect(() => {
    applyThemeFromLocalStorage();
  }, []);

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate, loading, location.pathname]);

  const handleLogin = async (values: { email: string; password: string }) => {
    setLoading(true);
    setAlertMessage(null);

    try {
      const response = await userService.login(values.email, values.password);
      if (response.success && response.user) {
        const user: User = {
          id: response.user.id,
          username: response.user.username,
          email: response.user.email,
          firstName: response.user.firstName,
          lastName: response.user.lastName,
          fullName: response.user.fullName,
          isVerified: response.user.isVerified,
          isActive: response.user.isActive,
          profilePictureUrl: response.user.profilePictureUrl,
          permissions: response.user.permissions,
        };
        setAuth(user);
        setAlertMessage("Login successful!");
        setAlertType("success");
        navigate("/dashboard", { replace: true });
      } else {
        setAlertMessage(
          response.message || "Login failed. Please check your credentials."
        );
        setAlertType("error");
      }
    } catch (error: any) {
      console.log("Login failed:", error.message);
      setAlertMessage(
        error.message || "Login failed. Please check your credentials."
      );
      setAlertType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (values: { email: string }) => {
    setLoading(true);
    setAlertMessage(null);

    try {
      // Send email as raw string instead of JSON object
      const response = await userService.forgotPassword(values.email);
      if (response.success) {
        setAlertMessage("New Password sent to your email.");
        setAlertType("success");
        forgotForm.resetFields(); // Clear the form
      } else {
        setAlertMessage(
          response.message || "Failed to send reset new password."
        );
        setAlertType("error");
      }
    } catch (error: any) {
      console.log("Forgot password failed:", error.message);
      setAlertMessage(error.message || "Failed to send reset new password.");
      setAlertType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fullscreen-background"
      style={{
        backgroundColor: "var(--app-bg-color)",
        color: "var(--app-text-color)",
        fontFamily: "var(--app-font-family)",
        fontSize: "var(--app-font-size)",
      }}
    >
      {loading && <LoadingOverlay />}
      <div className="glass-panel">
        <div style={{ textAlign: "center" }}>
          {/* <img src="/logo.png" alt="Slick HRM" style={{ width: 60 }} /> */}
          <h2 style={{ color: "var(--app-text-color)" }}>Business Management</h2>
        </div>

        {alertMessage && (
          <Alert
            message={alertMessage}
            type={alertType!}
            showIcon
            closable
            onClose={() => setAlertMessage(null)}
            style={{ marginBottom: 16 }}
          />
        )}

        {isForgotPassword ? (
          <Form
            form={forgotForm}
            layout="vertical"
            onFinish={handleForgotPassword}
            disabled={loading}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email format!" },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block disabled={loading}>
                Send Reset Link
              </Button>
            </Form.Item>
            <div className="forgot-password-wrapper">
              <Link
                onClick={() => setIsForgotPassword(false)}
                style={{
                  fontSize: "var(--app-font-size)",
                  fontFamily: "var(--app-font-family)",
                  color: "var(--app-text-color)",
                }}
              >
                ← Back to Login
              </Link>
            </div>
          </Form>
        ) : (
          <Form
            form={loginForm}
            layout="vertical"
            onFinish={handleLogin}
            disabled={loading}
          >
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email format!" },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please enter your password!" },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message:
                    "Password must include uppercase, lowercase, and a number.",
                },
                { min: 6, message: "Password must be at least 6 characters." },
              ]}
            >
              <Input.Password />
            </Form.Item>

            <div className="forgot-password-wrapper">
              <Link
                onClick={() => setIsForgotPassword(true)}
                style={{
                  fontSize: "var(--app-font-size)",
                  fontFamily: "var(--app-font-family)",
                  color: "var(--app-text-color)",
                }}
              >
                Forgot Password?
              </Link>
            </div>

            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>
                Login
              </Button>
            </Form.Item>
          </Form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
