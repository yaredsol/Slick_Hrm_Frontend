import React from 'react';
import { Popover, Button } from 'antd';

const MyPopoverComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <Popover content={<span>More information about this item</span>} title="Popover Title">
      <Button>Click to see Popover</Button>
    </Popover>
  </div>
);

export default MyPopoverComponent;
