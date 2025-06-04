import React from 'react';
import { Button, notification } from 'antd';

const MyNotificationComponent: React.FC = () => {
  const openNotification = () => {
    notification.open({
      message: 'Notification Title',
      description: 'This is the content of the notification.',
    });
  };

  return (
    <div style={{ marginTop: 50 }}>
      <Button type="primary" onClick={openNotification}>
        Open Notification
      </Button>
    </div>
  );
};

export default MyNotificationComponent;
