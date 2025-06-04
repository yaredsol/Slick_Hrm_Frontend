import React from 'react';
import { Form, Input, Button, DatePicker, message } from 'antd';
import { Rule } from 'antd/es/form';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

const MyForm: React.FC = () => {
  const onFinish = (values: { name: string; date: Dayjs }) => {
    console.log('Form values:', values);
    message.success('Form submitted successfully!');
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Submit Your Info</h2>
      <Form
        name="basic"
        initialValues={{
          name: '',
          date: dayjs(),
        }}
        onFinish={onFinish}
        autoComplete="off"
      >
        {/* Name Field */}
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please input your name!' }]}
        >
          <Input />
        </Form.Item>

        {/* Date Picker Field */}
        <Form.Item
          label="Date of Birth"
          name="date"
          rules={[{ required: true, message: 'Please select your birth date!' }]}
        >
          <DatePicker />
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

export default MyForm;
