import React from 'react';
import { Popconfirm, Button } from 'antd';

const MyPopconfirmComponent: React.FC = () => {
  const confirm = () => {
    console.log('Confirmed');
  };

  const cancel = () => {
    console.log('Canceled');
  };

  return (
    <div style={{ marginTop: 50 }}>
      <Popconfirm
        title="Are you sure?"
        onConfirm={confirm}
        onCancel={cancel}
        okText="Yes"
        cancelText="No"
      >
        <Button type="primary">Delete Item</Button>
      </Popconfirm>
    </div>
  );
};

export default MyPopconfirmComponent;
