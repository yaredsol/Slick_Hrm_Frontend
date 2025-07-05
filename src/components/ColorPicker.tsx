import React, { useState, useEffect } from "react";
import { ChromePicker } from "react-color";
import { Button, Popover } from "antd";
import { BgColorsOutlined } from "@ant-design/icons";

const ColorPicker = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentColor, setCurrentColor] = useState("#d0e8f9"); // Default color

  // Load saved color on page load
  useEffect(() => {
    const savedColor = localStorage.getItem("bgColor");
    if (savedColor) {
      setCurrentColor(savedColor);
      document.documentElement.style.setProperty("--global-bg-color", savedColor);
    }
  }, []);

  // Update color + save to localStorage
  const handleColorChange = (newColor: any) => {
    setCurrentColor(newColor.hex);
    document.documentElement.style.setProperty("--global-bg-color", newColor.hex);
    localStorage.setItem("bgColor", newColor.hex);
  };

  return (
    <Popover
      content={<ChromePicker color={currentColor} onChange={handleColorChange} />}
      trigger="click"
      open={isOpen}
      onOpenChange={(open) => setIsOpen(open)}
    >
      <Button
        icon={<BgColorsOutlined />}
        style={{
          position: "fixed",
          right: 20,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 1000,
        }}
      />
    </Popover>
  );
};

export default ColorPicker;