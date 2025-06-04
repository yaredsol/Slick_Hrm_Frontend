import React from 'react';
import { Timeline } from 'antd';

const MyTimelineComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Timeline>
      <Timeline.Item>2015-09-01 Create a services site</Timeline.Item>
      <Timeline.Item>2015-09-01 Solve initial network problems</Timeline.Item>
      <Timeline.Item>2015-09-01 Technical testing</Timeline.Item>
      <Timeline.Item color="red">2015-09-01 Network issues</Timeline.Item>
    </Timeline>
  </div>
);

export default MyTimelineComponent;
