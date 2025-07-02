import React from "react";
import { Card, Descriptions } from "antd";

const ProfilePage: React.FC = () => {
  return (
    <Card title="Profile Information">
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Name">John Doe</Descriptions.Item>
        <Descriptions.Item label="Email">johndoe@example.com</Descriptions.Item>
        <Descriptions.Item label="Role">Administrator</Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

export default ProfilePage;
