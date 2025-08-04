import { Form, Input } from "antd";

export default ({ item, rx }) => {
  return (
    <Form.Item
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      name={item}
      label={item}
      rules={[
        {
          required: item === "Comentarios generales" ? false : true,
          message: "Datos requeridos",
          // Desbloquear el pattern para comprobar el regex
          // pattern: rx,
        },
      ]}
    >
      {item === "Comentarios generales" ? (
        <Input.TextArea rows={4} id="outlined-basic" />
      ) : (
        <Input
          // rows={item === "Comentarios generales" ? 4 : 1}
          id="outlined-basic"
        />
      )}
    </Form.Item>
  );
};
