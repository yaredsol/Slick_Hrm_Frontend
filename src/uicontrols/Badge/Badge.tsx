import React from 'react';
import { Badge } from 'antd';

const MyBadgeComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Badge count={5}>
      <a href="#" className="head-example" />
    </Badge>
  </div>
);

export default MyBadgeComponent;
