import React, { useState } from 'react';
import { Switch, message } from 'antd';

const MySwitchComponent: React.FC = () => {
  const [checked, setChecked] = useState<boolean>(false);

  const handleChange = (checked: boolean) => {
    setChecked(checked);
    message.success(`The switch is ${checked ? 'ON' : 'OFF'}`);
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto' }}>
      <h2>Enable Feature</h2>

      {/* Switch Component */}
      <Switch checked={checked} onChange={handleChange} />

      <p style={{ marginTop: 10 }}>
        The feature is currently <strong>{checked ? 'enabled' : 'disabled'}</strong>.
      </p>
    </div>
  );
};

export default MySwitchComponent;
