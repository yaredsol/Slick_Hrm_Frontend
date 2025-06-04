import React from 'react';
import { Watermark } from 'antd';

const MyWatermarkComponent: React.FC = () => (
  <Watermark content="Confidential" style={{ padding: 50 }}>
    <div>
      <h3>Protected Content</h3>
      <p>This content is protected with a watermark.</p>
    </div>
  </Watermark>
);

export default MyWatermarkComponent;
