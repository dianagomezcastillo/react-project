import React from "react";
import Luces from "./Luces";
import { Col, Row } from "antd";
import CargaBateria from "./CargaBateria";
import PresionLlantas from "./PresionLlantas";
export default () => {
  return (
    <div>
      <Row>
        <Col span={8} />
        <Col span={8}>
          <Luces />
          <CargaBateria />
          <PresionLlantas />
        </Col>
      </Row>
    </div>
  );
};
