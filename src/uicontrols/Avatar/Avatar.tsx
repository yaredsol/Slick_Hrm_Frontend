import React from 'react';
import { Avatar } from 'antd';

const MyAvatarComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Avatar size={64} icon="user" />
    <Avatar size={64} src="https://randomuser.me/api/portraits/men/1.jpg" />
  </div>
);

export default MyAvatarComponent;
