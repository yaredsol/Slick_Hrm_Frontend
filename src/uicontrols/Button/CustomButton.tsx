import React from "react";
import { Button } from "antd";

interface PrimaryButtonProps {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ id, label, icon }) => {
  return (
    <Button
      type="primary"
      htmlType="submit"
      icon={icon}
      id={id}
      block
    >
      {label}
    </Button>
  );
}