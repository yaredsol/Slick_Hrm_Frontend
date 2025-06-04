import React from 'react';
import { Progress, Button } from 'antd';

const MyProgressComponent: React.FC = () => (
  <div style={{ marginTop: 50 }}>
    <Progress percent={50} status="active" />
    <Button type="primary" style={{ marginTop: 20 }}>
      Start
    </Button>
  </div>
);

export default MyProgressComponent;
