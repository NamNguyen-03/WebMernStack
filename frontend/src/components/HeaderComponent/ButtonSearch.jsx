import { Button, Input } from "antd";
import React from "react";
import { SearchOutlined } from "@ant-design/icons";
import { Color } from "antd/es/color-picker";
export const ButtonSearch = (props) => {
  const { size, placeholder, textbutton } = props;
  return (
    <div style={{ display: "flex" }}>
      <Input
        size={size}
        placeholder={placeholder}
        bordered={false}
        style={{ backgroundColor: "#fff" }}
      />
      <Button
        size="large"
        bordered={false}
        style={{ backgroundColor: "rgba(3, 128, 236, 1)" }}
        icon={<SearchOutlined />}
      >
        {textbutton}
      </Button>
    </div>
  );
};
