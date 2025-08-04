import React from "react";
import { Form, Select } from "antd";
const options = [
  { value: "Buen estado", label: "Buen estado" },
  { value: "Cambio Recomendado", label: "Cambio Recomendado" },
  { value: "Requiere Cambio", label: "Requiere Cambio" },
];

export default () => {
  return (
    <div>
      <h4>Luces</h4>
      <Form.Item
        labelCol={{ span: 10 }}
        wrapperCol={{ span: 14 }}
        name={"Luces frontales"}
        label={"Luces frontales"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Select className="whole-width" options={options} />
      </Form.Item>
      <Form.Item
        labelCol={{ span: 10 }}
        wrapperCol={{ span: 14 }}
        name={"Luces posteriores"}
        label={"Luces posteriores"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Select className="whole-width" options={options} />
      </Form.Item>
    </div>
  );
};
