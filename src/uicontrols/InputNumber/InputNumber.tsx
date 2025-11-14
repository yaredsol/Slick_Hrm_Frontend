import React, { useState } from 'react';
import { InputNumber, Form, Button, message } from 'antd';

const MyInputNumberForm: React.FC = () => {
  const [value, setValue] = useState<number>(0);

  const onFinish = (values: { number: number }) => {
    console.log('Form values:', values);
    message.success('Form submitted successfully!');
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Input Number Example</h2>
      <Form
        name="number-form"
        onFinish={onFinish}
        initialValues={{
          number: value,
        }}
        autoComplete="off"
      >
        {/* Input Number Field */}
        <Form.Item
          label="Enter a Number"
          name="number"
          rules={[
            { required: true, message: 'Please input a number!' },
            { type: 'number', message: 'Must be a valid number!' },
          ]}
        >
          <InputNumber
            min={1}
            max={100}
            step={1}
            defaultValue={0}
            value={value}
            onChange={(newValue) => setValue(newValue || 0)}
            style={{ width: '100%' }}
          />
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

export default MyInputNumberForm;
