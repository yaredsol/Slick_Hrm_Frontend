import React, { useState } from 'react';
import { Select, Button, message } from 'antd';

const { Option } = Select;

const MySelectComponent: React.FC = () => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(undefined);

  const handleChange = (value: string) => {
    setSelectedValue(value);
    console.log(`Selected value: ${value}`);
  };

  const handleSubmit = () => {
    if (selectedValue) {
      message.success(`You selected: ${selectedValue}`);
    } else {
      message.error('Please select an option!');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Select Your Favorite Fruit</h2>

      {/* Select Dropdown */}
      <Select
        value={selectedValue}
        onChange={handleChange}
        placeholder="Select a fruit"
        style={{ width: '100%' }}
      >
        <Option value="apple">Apple</Option>
        <Option value="banana">Banana</Option>
        <Option value="cherry">Cherry</Option>
        <Option value="grape">Grape</Option>
      </Select>

      {/* Submit Button */}
      <Button type="primary" onClick={handleSubmit} style={{ marginTop: 20 }}>
        Submit
      </Button>
    </div>
  );
};

export default MySelectComponent;
