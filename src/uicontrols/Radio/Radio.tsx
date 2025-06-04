import React, { useState } from 'react';
import { Radio, Form, Button, message } from 'antd';

const MyRadioForm: React.FC = () => {
  const [value, setValue] = useState<string>('apple'); // Default selection

  const onChange = (e: any) => {
    setValue(e.target.value); // Update selected value
  };

  const onFinish = () => {
    message.success(`You selected: ${value}`);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Select Your Favorite Fruit</h2>
      <Form name="radio-form" onFinish={onFinish}>
        {/* Radio Group */}
        <Form.Item
          label="Favorite Fruit"
          name="fruit"
          rules={[{ required: true, message: 'Please select your favorite fruit!' }]}
        >
          <Radio.Group value={value} onChange={onChange}>
            <Radio value="apple">Apple</Radio>
            <Radio value="banana">Banana</Radio>
            <Radio value="cherry">Cherry</Radio>
          </Radio.Group>
        </Form.Item>

        {/* Submit Button */}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default MyRadioForm;
