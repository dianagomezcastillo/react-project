import React from "react";
import CargaBateria from "./CargaBateria";
import { Col, Row } from "antd";
import PresionLlantas from "./PresionLlantas";
export default () => {
  return (
    <div>
      <Row>
        <Col span={8} />
        <Col span={8}>
          <CargaBateria />
          <PresionLlantas />
        </Col>
      </Row>
    </div>
  );
};
