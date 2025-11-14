import React from 'react';
import { Alert, Button } from 'antd';

const MyAlertComponent: React.FC = () => (
  <div style={{ marginTop: 50 }}>
    <Alert message="Success" description="This is a success alert" type="success" showIcon />
    <Alert message="Error" description="This is an error alert" type="error" showIcon style={{ marginTop: 20 }} />
    <Alert message="Warning" description="This is a warning alert" type="warning" showIcon style={{ marginTop: 20 }} />
    <Alert message="Info" description="This is an info alert" type="info" showIcon style={{ marginTop: 20 }} />
  </div>
);

export default MyAlertComponent;
