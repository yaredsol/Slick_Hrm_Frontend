import React from "react";
import { Input } from "antd";

interface PasswordInputProps {
  placeholder?: string;
  id?: string;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({ placeholder, id }) => {
  return <Input.Password placeholder={placeholder} id={id}
  style={{
     marginTop: "10px"
      }}
  />;
}