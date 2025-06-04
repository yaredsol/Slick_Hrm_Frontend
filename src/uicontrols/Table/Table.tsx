import React from 'react';
import { Table } from 'antd';

const MyTableComponent: React.FC = () => {
  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Age', dataIndex: 'age', key: 'age' },
    { title: 'Address', dataIndex: 'address', key: 'address' },
  ];

  const data = [
    { key: '1', name: 'John Doe', age: 32, address: 'New York' },
    { key: '2', name: 'Jane Smith', age: 28, address: 'Los Angeles' },
    { key: '3', name: 'Sam Green', age: 45, address: 'Chicago' },
  ];

  return (
    <div style={{ marginTop: 20 }}>
      <Table columns={columns} dataSource={data} />
    </div>
  );
};

export default MyTableComponent;
