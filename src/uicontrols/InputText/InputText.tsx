import React from "react";
import { Input } from "antd";

interface InputEmailProps {
  placeholder?: string;
  id?: string;
}

export const InputEmail: React.FC<InputEmailProps> = ({ placeholder, id }) => {
  return <Input type="email" placeholder={placeholder} id={id} 
  style={{
     marginTop: "10px"
      }}/>;
  
};
