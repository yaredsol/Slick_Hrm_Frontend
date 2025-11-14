import React from 'react';
import { Tag } from 'antd';

const MyTagComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Tag color="blue">New</Tag>
    <Tag color="green">Success</Tag>
    <Tag color="red">Error</Tag>
    <Tag color="gold">Warning</Tag>
  </div>
);

export default MyTagComponent;
