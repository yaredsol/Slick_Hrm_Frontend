import React from 'react';
import { Input } from 'antd';
import '../../asset/style/input.scss';

interface InputTextProps {
  placeholder?: string;
  prefix?: React.ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputText: React.FC<InputTextProps> = ({ placeholder, prefix, value, onChange }) => {
  return <Input placeholder={placeholder} prefix={prefix} value={value} onChange={onChange} />;
};

export default InputText;
