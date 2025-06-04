import React from 'react';
import { List } from 'antd';

const MyListComponent: React.FC = () => (
  <div style={{ marginTop: 20 }}>
    <List
      size="large"
      header={<div>My List</div>}
      bordered
      dataSource={['Item 1', 'Item 2', 'Item 3']}
      renderItem={item => <List.Item>{item}</List.Item>}
    />
  </div>
);

export default MyListComponent;
