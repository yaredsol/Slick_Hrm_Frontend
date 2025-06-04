import React from 'react';
import { Result, Button } from 'antd';

const MyResultComponent: React.FC = () => (
  <div style={{ marginTop: 50 }}>
    <Result
      status="success"
      title="Successfully Completed"
      subTitle="You have completed the task!"
      extra={<Button type="primary">Go Back</Button>}
    />
  </div>
);

export default MyResultComponent;
