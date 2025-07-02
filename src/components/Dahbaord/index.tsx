import React from "react";
import { Card, Typography } from "antd";

const { Title, Paragraph } = Typography;

const DashboardPage: React.FC = () => {
  return (
    <Card>
      <Title level={2}>Dashboard</Title>
      <Paragraph>
        Welcome to the Dashboard! This is your main overview screen.
      </Paragraph>
    </Card>
  );
};

export default DashboardPage;
