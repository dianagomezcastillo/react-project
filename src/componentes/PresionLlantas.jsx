import React from "react";
import { Form, Slider } from "antd";

export default () => {
  return (
    <div>
      <h4>Presión de las llantas</h4>
      <Form.Item
        labelCol={{ span: 13 }}
        wrapperCol={{ span: 12 }}
        name={"Llanta superior derecha"}
        label={"Llanta superior derecha"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Slider defaultValue={0} step={1} max={50} />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 13 }}
        wrapperCol={{ span: 12 }}
        name={"Llanta superior izquierda"}
        label={"Llanta superior izquierda"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Slider defaultValue={0} step={1} max={50} />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 13 }}
        wrapperCol={{ span: 12 }}
        name={"Llanta inferior derecha"}
        label={"Llanta inferior derecha"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Slider defaultValue={0} step={1} max={50} />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 13 }}
        wrapperCol={{ span: 12 }}
        name={"Llanta inferior izquierda"}
        label={"Llanta inferior izquierda"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Slider defaultValue={0} step={1} max={50} />
      </Form.Item>
    </div>
  );
};
