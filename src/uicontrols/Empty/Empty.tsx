import React from 'react';
import { Empty } from 'antd';

const MyEmptyComponent: React.FC = () => (
  <div style={{ textAlign: 'center', marginTop: 50 }}>
    <Empty description="No Data" />
  </div>
);

export default MyEmptyComponent;
