import React, { useEffect, useState } from "react";
import { Button, Input, Popover, Select, Slider, Tooltip } from "antd";
import { SettingOutlined } from "@ant-design/icons";

const { Option } = Select;

const availableFonts = [
  "Arial",
  "Roboto",
  "Georgia",
  "Times New Roman",
  "Courier New",
  "Verdana",
];

const SettingsPanel: React.FC = () => {
  const [fontSize, setFontSize] = useState("14");
  const [textColor, setTextColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fontFamily, setFontFamily] = useState("Arial");
  const [popoverVisible, setPopoverVisible] = useState(false);

  useEffect(() => {
    const storedFontSize = localStorage.getItem("theme-font-size") || "14";
    const storedTextColor = localStorage.getItem("theme-text-color") || "#000000";
    const storedBgColor = localStorage.getItem("theme-bg-color") || "#ffffff";
    const storedFontFamily = localStorage.getItem("theme-font-family") || "Arial";

    setFontSize(storedFontSize);
    setTextColor(storedTextColor);
    setBgColor(storedBgColor);
    setFontFamily(storedFontFamily);

    applyStylesToDocument(
      storedFontSize,
      storedTextColor,
      storedBgColor,
      storedFontFamily
    );
  }, []);

  const applyStylesToDocument = (
    size: string,
    text: string,
    bg: string,
    font: string
  ) => {
    document.documentElement.style.setProperty("--app-font-size", `${size}px`);
    document.documentElement.style.setProperty("--app-text-color", text);
    document.documentElement.style.setProperty("--app-bg-color", bg);
    document.documentElement.style.setProperty("--app-font-family", font);
  };

  const applySettings = () => {
    localStorage.setItem("theme-font-size", fontSize);
    localStorage.setItem("theme-text-color", textColor);
    localStorage.setItem("theme-bg-color", bgColor);
    localStorage.setItem("theme-font-family", fontFamily);

    applyStylesToDocument(fontSize, textColor, bgColor, fontFamily);

    setPopoverVisible(false);
  };

  const content = (
    <div style={{ width: 260 }}>
      <div style={{ marginBottom: 12 }}>
        <label>Font Size</label>
        <Slider
          min={10}
          max={24}
          value={parseInt(fontSize)}
          onChange={(value) => setFontSize(value.toString())}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Font Family</label>
        <Select
          value={fontFamily}
          onChange={(value) => setFontFamily(value)}
          style={{ width: "100%" }}
        >
          {availableFonts.map((font) => (
            <Option key={font} value={font} style={{ fontFamily: font }}>
              {font}
            </Option>
          ))}
        </Select>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Text Color</label>
        <Input
          type="color"
          value={textColor}
          onChange={(e) => setTextColor(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Background Color</label>
        <Input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </div>

      <Button type="primary" block onClick={applySettings}>
        Save Settings
      </Button>
    </div>
  );

  return (
    <div style={{ position: "fixed", right: 20, bottom: 20, zIndex: 9999 }}>
      <Popover
        content={content}
        title="Customize Theme"
        trigger="click"
        open={popoverVisible}
        onOpenChange={(visible) => setPopoverVisible(visible)}
      >
        <Tooltip title="Settings">
          <Button shape="circle" icon={<SettingOutlined />} />
        </Tooltip>
      </Popover>
    </div>
  );
};

export default SettingsPanel;
