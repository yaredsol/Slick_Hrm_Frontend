import React, { useState } from 'react';
import { Rate, message, Button } from 'antd';

const MyRateComponent: React.FC = () => {
  const [value, setValue] = useState<number>(3); // Default rating value

  const onChange = (newValue: number) => {
    setValue(newValue);
    console.log('Selected Value:', newValue);
  };

  const onSubmit = () => {
    message.success(`You rated ${value} stars!`);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Rate Your Experience</h2>

      {/* Display Rate Component */}
      <Rate value={value} onChange={onChange} />

      {/* Submit Button */}
      <Button type="primary" onClick={onSubmit} style={{ marginTop: 20 }}>
        Submit Rating
      </Button>
    </div>
  );
};

export default MyRateComponent;
