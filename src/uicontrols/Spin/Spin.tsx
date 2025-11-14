import React, { useState } from 'react';
import { Spin, Button } from 'antd';

const MySpinComponent: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const toggleLoading = () => setLoading(!loading);

  return (
    <div style={{ marginTop: 50, textAlign: 'center' }}>
      <Button onClick={toggleLoading}>
        {loading ? 'Stop Loading' : 'Start Loading'}
      </Button>
      <Spin spinning={loading} size="large" style={{ marginTop: 20 }} />
    </div>
  );
};

export default MySpinComponent;
