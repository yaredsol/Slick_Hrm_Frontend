import React from 'react';
import { Button } from 'antd';
import '../../asset/style/button.scss';

interface CustomButtonProps {
  text: string;
  onClick?: () => void;
  htmlType?: 'button' | 'submit' | 'reset';
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, onClick, htmlType = 'button' }) => {
  return (
    <Button type="primary" onClick={onClick} htmlType={htmlType} block>
      {text}
    </Button>
  );
};

export default CustomButton;
