import React from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './asset/style/index.scss';

import Login from './components/login/Login';
import { CustomButton, InputText, PasswordInput } from './uicontrols'; 
const App: React.FC = () => {
  const handleLoginSubmit = (data: { email: string; password: string }) => {
    console.log('Form submitted:', data);
  };

  return (
    <ConfigProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <Login
                onSubmit={handleLoginSubmit}
                CustomButtonComponent={CustomButton}
                InputTextComponent={InputText}
                PasswordInputComponent={PasswordInput}
              />
            }
          />
        </Routes>
      </Router>
    </ConfigProvider>
  );
};

export default App;
