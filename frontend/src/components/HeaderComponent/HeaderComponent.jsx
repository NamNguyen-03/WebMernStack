import React from "react";
import { Col } from "antd";
import {
  WrapperHeader,
  WrapperHeaderAccount,
  WrapperTextHeader,
  TextHeader,
} from "./style";
import Search from "antd/es/transfer/search";
import {
  CaretDownOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { ButtonSearch } from "./ButtonSearch";
const HeaderComponent = () => {
  return (
    <div>
      <WrapperHeader gutter={16}>
        <Col span={6}>
          <WrapperTextHeader>ShopBanQuanAo</WrapperTextHeader>
        </Col>
        <Col span={12}>
          <ButtonSearch
            placeholder="Nhập vào từ khóa"
            size="large"
            textbutton="Tìm kiếm"
            // onSearch={onSearch}
          />
        </Col>
        <Col span={6} style={{ display: "flex", gap: "20px" }}>
          <WrapperHeaderAccount>
            <UserOutlined style={{ fontSize: "30px" }} />
            <div>
              <TextHeader>Đăng Nhập/Đăng Kí</TextHeader>
              <div>
                <TextHeader>Tài Khoản</TextHeader>
                <CaretDownOutlined />
              </div>
            </div>
          </WrapperHeaderAccount>
          <div>
            <ShoppingCartOutlined style={{ fontSize: "30px", color: "#fff" }} />
            <TextHeader>Giỏ Hàng</TextHeader>
          </div>
        </Col>
      </WrapperHeader>
    </div>
  );
};

export default HeaderComponent;
