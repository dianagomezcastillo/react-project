import { Slider, Form } from "antd";

export default () => {
  return (
    <div>
      <h4>Batería</h4>
      <Form.Item
        labelCol={{ span: 10 }}
        wrapperCol={{ span: 14 }}
        name={"Carga batería"}
        label={"Carga batería"}
        rules={[
          {
            required: true,
            message: "Datos requeridos",
          },
        ]}
      >
        <Slider step={1} max={100} />
      </Form.Item>
    </div>
  );
};
