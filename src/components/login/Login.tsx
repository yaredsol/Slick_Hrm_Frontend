import React, { useState } from "react";
import { Form, Button } from "antd";
import "../../asset/main.scss";

interface LoginPageProps {
  EmailInput: React.ReactNode;
  PasswordInput: React.ReactNode;
  SubmitButton: React.ReactNode;
  ProfileIcon?: React.ReactNode;
  onFinish: (values: any) => void;
  onForgotPasswordSubmit: (email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({
  EmailInput,
  PasswordInput,
  SubmitButton,
  ProfileIcon,
  onFinish,
  onForgotPasswordSubmit,
}) => {
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotForm] = Form.useForm();

  const handleForgotPassword = () => {
    forgotForm.validateFields(["email"]).then((values) => {
      onForgotPasswordSubmit(values.email);
    });
  };

  return (
    <div className="fullscreen-background">
      <div className="glass-panel">
        {ProfileIcon && (
          <div style={{ textAlign: "center" }}>
            {ProfileIcon}
            <h2 style={{ color: "#fff" }}>Slick HRM</h2>
          </div>
        )}

        {isForgotPassword ? (
          <Form form={forgotForm} layout="vertical" name="forgot-password-form">
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email format!" },
              ]}
            >
              {EmailInput}
            </Form.Item>
            <Form.Item>
              <Button type="primary" block onClick={handleForgotPassword}>
                Send Reset Link
              </Button>
            </Form.Item>

            <div className="forgot-password-wrapper">
              <a onClick={() => setIsForgotPassword(false)}>← Back to Login</a>
            </div>
          </Form>
        ) : (
          // Login Form
          <Form layout="vertical" name="login-form" onFinish={onFinish}>
            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Invalid email format!" },
              ]}
            >
              {EmailInput}
            </Form.Item>
            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password!" },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message:
                    "Password must include at least 1 uppercase letter, 1 lowercase letter, and 1 number.",
                },
                { min: 6, message: "Password must be at least 6 characters." },
              ]}
            >
              {PasswordInput}
            </Form.Item>

            <div className="forgot-password-wrapper">
              <a onClick={() => setIsForgotPassword(true)}>Forgot Password?</a>
            </div>

            <Form.Item>{SubmitButton}</Form.Item>
          </Form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
