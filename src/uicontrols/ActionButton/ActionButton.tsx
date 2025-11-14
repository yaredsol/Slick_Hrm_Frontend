import React from "react";
import { Button, Badge, Tooltip } from "antd";
import { motion } from "framer-motion";

interface ActionButtonProps {
  icon: React.ReactNode;
  title: string;
  color: string;
  notifications?: number;
  onClick?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  title,
  color,
  notifications,
  onClick,
}) => (
  <motion.div whileHover={{ scale: 1.25 }} whileTap={{ scale: 0.95 }}>
    <Tooltip title={title} color={color}>
      <Badge count={notifications} offset={[-10, 10]}>
        <Button
          shape="circle"
          icon={icon}
          size="small"
          className="action-button"
          style={{
            backgroundColor: `${color}10`,
            color,
            border: `1px solid ${color}20`,
          }}
          onClick={onClick}
        />
      </Badge>
    </Tooltip>
  </motion.div>
);

export default ActionButton;
