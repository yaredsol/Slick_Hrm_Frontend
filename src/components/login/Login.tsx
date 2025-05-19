// src/components/login/Login.tsx
import React from 'react';
import { Form, Card } from 'antd';
import { CustomButton, InputText, PasswordInput } from '../../uicontrols';
import '../../asset/style/login.scss';

type LoginFormValues = {
  email: string;
  password: string;
};

type LoginProps = {
  onSubmit: (data: LoginFormValues) => void;
  CustomButtonComponent: React.ComponentType<any>;
  InputTextComponent: React.ComponentType<any>;
  PasswordInputComponent: React.ComponentType<any>;
};

const Login: React.FC<LoginProps> = ({
  onSubmit,
  CustomButtonComponent,
  InputTextComponent,
  PasswordInputComponent,
}) => {
  const [form] = Form.useForm();

  const handleFinish = (values: LoginFormValues) => {
    onSubmit(values);
  };

  return (
    <div className="login-wrapper">
      <Card title="Login" className="login-card">
        <Form form={form} onFinish={handleFinish} layout="vertical">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Enter a valid email address' },
            ]}
          >
            <InputTextComponent placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <PasswordInputComponent placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <CustomButtonComponent text="Log In" htmlType="submit" />
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
