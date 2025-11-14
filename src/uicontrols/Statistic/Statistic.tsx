import React from 'react';
import { Statistic } from 'antd';

const MyStatisticComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Statistic title="Active Users" value={112893} />
    <Statistic title="Total Sales" value={112893} prefix="$" />
    <Statistic title="Percentage" value={87.5} suffix="%" />
  </div>
);

export default MyStatisticComponent;
