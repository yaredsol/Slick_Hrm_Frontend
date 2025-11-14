import React, { useState } from 'react';
import { Checkbox } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';

const MyCheckbox: React.FC = () => {
  const [checked, setChecked] = useState<boolean>(false);

  const onChange = (e: CheckboxChangeEvent) => {
    console.log(`Checked = ${e.target.checked}`);
    setChecked(e.target.checked);
  };

  return (
    <Checkbox checked={checked} onChange={onChange}>
      Accept Terms and Conditions
    </Checkbox>
  );
};

export default MyCheckbox;
