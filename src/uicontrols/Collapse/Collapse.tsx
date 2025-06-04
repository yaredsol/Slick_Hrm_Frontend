import React from 'react';
import { Collapse } from 'antd';

const { Panel } = Collapse;

const MyCollapseComponent: React.FC = () => (
  <Collapse defaultActiveKey={['1']} style={{ marginTop: 20 }}>
    <Panel header="This is a panel" key="1">
      <p>Some content here...</p>
    </Panel>
    <Panel header="This is another panel" key="2">
      <p>More content...</p>
    </Panel>
  </Collapse>
);

export default MyCollapseComponent;
