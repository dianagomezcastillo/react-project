import React from "react";
import { Checkbox } from "antd";
import {
  Button,
  Form,
  Input,
  Col,
  Row,
  DatePicker,
  Select,
  TimePicker,
  Tooltip,
} from "antd";
import Luces from "./Luces";

export default () => {
  return (
    <div>
      <Row>
        <Col span={8} />
        <Col span={8}>
          <Luces />
        </Col>
      </Row>
    </div>
  );
};
