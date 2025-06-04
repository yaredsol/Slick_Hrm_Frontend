// import React, { useState } from 'react';
// import { Form } from 'antd';
// import GlassContainer from '../components/login/GlassContainer';
// import Image from '../uicontrols/Image';
// import InputText from '../uicontrols/InputText';
// import PasswordInput from '../uicontrols/PasswordInput';
// import Button from '../uicontrols/Button';
// import Typography from '../uicontrols/Typography';
// import bgImage from '../asset/background.jpg';

// const AuthPage: React.FC = () => {
//   const [isForgotPassword, setIsForgotPassword] = useState(false);
//   const [loginForm] = Form.useForm();
//   const [forgotForm] = Form.useForm();

//   const handleLogin = (values: any) => {
//     console.log('Login submitted:', values);
//     // Simulate login
//   };

//   const handleForgotPassword = (values: any) => {
//     console.log('Forgot password submitted:', values);
//     // Simulate reset email
//   };

//   return (
//     <GlassContainer backgroundImage={<Image src={bgImage} preview={false} />}>
//       {!isForgotPassword ? (
//         <Form form={loginForm} layout="vertical" onFinish={handleLogin}>
//           <Typography.Title level={2}>Login</Typography.Title>

//           <Form.Item
//             name="email"
//             rules={[{ required: true, message: 'Please enter your email!' }]}
//           >
//             <InputText placeholder="Enter your email" />
//           </Form.Item>

//           <Form.Item
//             name="password"
//             rules={[{ required: true, message: 'Please enter your password!' }]}
//           >
//             <PasswordInput placeholder="Enter your password" />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block>
//               Login
//             </Button>
//           </Form.Item>

//           <Form.Item>
//             <Button type="link" onClick={() => setIsForgotPassword(true)}>
//               Forgot Password?
//             </Button>
//           </Form.Item>
//         </Form>
//       ) : (
//         <Form form={forgotForm} layout="vertical" onFinish={handleForgotPassword}>
//           <Typography.Title level={3}>Reset Password</Typography.Title>

//           <Form.Item
//             name="email"
//             rules={[{ required: true, message: 'Please enter your email!' }]}
//           >
//             <InputText placeholder="Enter your email" />
//           </Form.Item>

//           <Form.Item>
//             <Button type="primary" htmlType="submit" block>
//               Send Reset Link
//             </Button>
//           </Form.Item>

//           <Form.Item>
//             <Button type="link" onClick={() => setIsForgotPassword(false)}>
//               Back to Login
//             </Button>
//           </Form.Item>
//         </Form>
//       )}
//     </GlassContainer>
//   );
// };

// export default AuthPage;
