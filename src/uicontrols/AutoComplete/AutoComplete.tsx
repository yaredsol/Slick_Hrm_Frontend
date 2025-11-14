import React, { useState } from 'react';
import { AutoComplete, Input } from 'antd';

// Define the component
const MyAutoComplete: React.FC = () => {
  // Explicitly type the options as an array of objects with a `value` string
  const [options, setOptions] = useState<{ value: string }[]>([]);

  // Add type annotation to the value parameter
  const handleSearch = (value: string): void => {
    const data = ['Apple', 'Banana', 'Cherry', 'Date', 'Grapes', 'Mango'];

    const filtered = value
      ? data
          .filter((item) =>
            item.toLowerCase().includes(value.toLowerCase())
          )
          .map((item) => ({ value: item }))
      : [];

    setOptions(filtered);
  };

  const onSelect = (value: string): void => {
    console.log('Selected:', value);
  };

  return (
    <AutoComplete
      options={options}
      style={{ width: 300 }}
      onSearch={handleSearch}
      onSelect={onSelect}
      placeholder="Type a fruit name"
    >
      <Input />
    </AutoComplete>
  );
};

export default MyAutoComplete;
