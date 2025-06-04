import React, { useState } from 'react';
import { ColorPicker } from 'antd';
import type { Color } from 'antd/es/color-picker';

const MyColorPicker: React.FC = () => {
  const [color, setColor] = useState<string>('#1677ff');

  const handleChange = (color: Color) => {
    setColor(color.toHexString()); // or .toRgbString()
    console.log('Selected color:', color.toHexString());
  };

  return (
    <div>
      <ColorPicker value={color} onChange={handleChange} />
      <p>Selected Color: <span style={{ color }}>{color}</span></p>
    </div>
  );
};

export default MyColorPicker;
