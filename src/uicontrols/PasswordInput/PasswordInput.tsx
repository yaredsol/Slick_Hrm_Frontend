import React from 'react';
import { Input } from 'antd';
import '../../asset/style/password.scss';

interface PasswordInputProps {
  placeholder?: string;
  prefix?: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PasswordInput: React.FC<PasswordInputProps> = ({ placeholder, prefix, value, onChange }) => {
  return <Input.Password placeholder={placeholder} prefix={prefix} value={value} onChange={onChange} />;
};

export default PasswordInput;
