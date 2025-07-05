import React from "react";
import { Card, Typography } from "antd";
import { motion } from "framer-motion";

const { Text, Title } = Typography;

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, change, color }) => (
  <motion.div whileHover={{ y: -5 }}>
    <Card className="stat-card">
      <div className="stat-content">
        <div className="stat-text">
          <Text type="secondary">{title}</Text>
          <Title level={3}>{value}</Title>
          <Text type={change.startsWith("+") ? "success" : "danger"}>{change}</Text>
        </div>
        <div className="stat-icon" style={{ color }}>
          {icon}
        </div>
      </div>
    </Card>
  </motion.div>
);

export default StatCard;