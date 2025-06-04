import React from "react";
import LoginPage from "./components/login/Login";
import { InputEmail } from "./uicontrols/InputText/InputText";
import { PasswordInput } from "./uicontrols/PasswordInput/PasswordInput";
import { PrimaryButton } from "./uicontrols/Button/CustomButton";
import { LoginOutlined, UserOutlined } from "@ant-design/icons"; 

const App = () => {
  const handleLogin = (values: any) => {
    console.log("Login submitted:", values);
  };

  const handleForgotPassword = (email: string) => {
    console.log("Forgot password submitted for email:", email);
    alert(`Send reset link to: ${email}`);
  };

  return (
    <LoginPage
      onFinish={handleLogin}
      onForgotPasswordSubmit={handleForgotPassword} 
      EmailInput={<InputEmail placeholder="Enter your email" />}
      PasswordInput={<PasswordInput placeholder="Enter your password" />}
      SubmitButton={
        <PrimaryButton id="login-btn" label="Login" icon={<LoginOutlined />} />
      }
      ProfileIcon={
        <UserOutlined style={{ fontSize: "28px", color: "#fff" }} /> 
      }
    />
  );
};

export default App;
