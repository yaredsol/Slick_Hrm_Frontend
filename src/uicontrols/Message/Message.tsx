import React from 'react';
import { Button, message } from 'antd';

const MyMessageComponent: React.FC = () => {
  const showMessage = () => {
    message.success('This is a success message!');
  };

  return (
    <div style={{ marginTop: 50 }}>
      <Button type="primary" onClick={showMessage}>
        Show Success Message
      </Button>
    </div>
  );
};

export default MyMessageComponent;
