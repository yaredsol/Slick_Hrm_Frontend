import React, { useState } from 'react';
import { Transfer, Button } from 'antd';
import { TransferItem } from 'antd/es/transfer';

const MyTransferComponent: React.FC = () => {
  const [targetKeys, setTargetKeys] = useState<(string | number)[]>([]); // Use (string | number)[] instead of Key[]
  const mockData: TransferItem[] = [
    { key: '1', title: 'Item 1' },
    { key: '2', title: 'Item 2' },
    { key: '3', title: 'Item 3' },
    { key: '4', title: 'Item 4' },
    { key: '5', title: 'Item 5' },
  ];

  const handleChange = (newTargetKeys: (string | number)[], direction: string, moveKeys: (string | number)[]) => {
    setTargetKeys(newTargetKeys);
    console.log('Direction:', direction, 'Moved Keys:', moveKeys);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <Transfer
        dataSource={mockData}
        titles={['Available', 'Selected']}
        targetKeys={targetKeys}
        // onChange={handleChange}
        render={(item) => item.title || 'No Title Available'}
        oneWay
      />
      <Button style={{ marginTop: 16 }} onClick={() => console.log(targetKeys)}>
        Show Selected Items
      </Button>
    </div>
  );
};

export default MyTransferComponent;
