import React, { useState } from "react";
import { usePost } from "../dataBase/Fetch";
import { QuestionCircleOutlined } from "@ant-design/icons";
import Modal from "../componentes/Modal";
import TextBoxes from "../componentes/TextBoxes";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Form,
  Col,
  Row,
  DatePicker,
  Select,
  TimePicker,
  Tooltip,
} from "antd";

export default () => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { postData, data, isPending, error } = usePost(
    "http://localhost:3000/vehiculosIngresados"
  );
  const navigate = useNavigate();

  const onFinish = (values) => {
    values.id = String(Date.now());
    values["Año del modelo"] = values["Año del modelo"]["$y"];
    values["HORA"] = values["HORA"]["$d"].toLocaleTimeString();
    values[
      "FECHA"
    ] = `${values["FECHA"]["$D"]}-${values["FECHA"]["$M"]}-${values["FECHA"]["$y"]}`;
    setIsModalOpen(true);
    postData(values);
    form.resetFields();
    navigate("/");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const label = [
    ["VIN", /^[A-Za-z0-9]{17}$/],
    ["Nombre del cliente", /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/],
    ["Modelo del vehículo", /^[A-Za-z0-9]{17}$/],
    ["Placas"],
    ["Teléfono del cliente", /^[0-9]{9}$/],
    ["Servicio a realizar", /^.*$/],
    ["Comentarios generales", /^.*$/],
  ];

  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };

  return (
    <>
      <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
      <Row className="background">
        <Col
          className={"background-purple"}
          style={{ padding: "20px" }}
          span={7}
        >
          <section>
            <Row>
              <h2 style={{ color: "white" }}>
                Registro de recepción de vehículos
              </h2>
            </Row>
            <Row>
              <img
                src="public\Imagenes\carros.jpg"
                alt="Nice cars"
                height={"500px"}
                style={{ width: "100%" }}
              />
            </Row>
          </section>
        </Col>

        <Col span={17}>
          <Row style={{ padding: "50px" }} gutter={[0, 0]}>
            <Col span={24}>
              <Form
                form={form}
                name="basic"
                wrapperCol={{ span: 16 }}
                labelCol={{ span: 8 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignContent: "center",
                  flexWrap: "wrap",
                }}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
                requiredMark={false}
                scrollToFirstError={{
                  behavior: "instant",
                  block: "end",
                  focus: true,
                }}
              >
                <TextBoxes item={label[0][0]} rx={label[0][1]} />

                <Form.Item
                  labelCol={{ span: 8 }}
                  wrapperCol={{ span: 16 }}
                  name={"FECHA"}
                  label={"Fecha recepción"}
                  rules={[
                    {
                      required: true,
                      message: "Datos requeridos",
                    },
                  ]}
                >
                  <DatePicker
                    className="whole-width"
                    placeholder="Selecciona la fecha"
                  />
                </Form.Item>

                <Form.Item
                  labelCol={{ span: 8 }}
                  wrapperCol={{ span: 16 }}
                  name={"HORA"}
                  label={"Hora recepción"}
                  rules={[
                    {
                      required: true,
                      message: "Datos requeridos",
                    },
                  ]}
                >
                  <TimePicker
                    className="whole-width"
                    placeholder="Selecciona la hora"
                    format="HH:mm"
                  />
                </Form.Item>

                <TextBoxes item={label[1][0]} rx={label[1][1]} />
                <TextBoxes item={label[2][0]} rx={label[2][1]} />

                <Form.Item
                  labelCol={{ span: 8 }}
                  wrapperCol={{ span: 16 }}
                  name={"Marca del vehículo"}
                  label={"Marca del vehículo"}
                  rules={[
                    {
                      required: true,
                      message: "Datos requeridos",
                    },
                  ]}
                >
                  <Select
                    className="whole-width"
                    onChange={handleChange}
                    options={[
                      { value: "Nissan", label: "Nissan" },
                      { value: "Hyundai", label: "Hyundai" },
                      { value: "Mazda", label: "Mazda" },
                    ]}
                  />
                </Form.Item>

                <Form.Item
                  labelCol={{ span: 8 }}
                  wrapperCol={{ span: 16 }}
                  name={"Año del modelo"}
                  label={"Año del modelo"}
                  rules={[
                    {
                      required: true,
                      message: "Datos requeridos",
                    },
                  ]}
                >
                  <DatePicker
                    className="whole-width"
                    placeholder="Selecciona el año"
                    picker="year"
                  />
                </Form.Item>

                <TextBoxes item={label[3][0]} />
                <TextBoxes item={label[4][0]} rx={label[4][1]} />

                <TextBoxes item={label[5][0]} rx={label[5][1]} />

                <TextBoxes item={label[6][0]} rx={label[6][1]} />

                <Row>
                  <Col span={12} />
                  <Col span={4}>
                    <Button
                      onClick={() => form.resetFields()}
                      style={{ backgroundColor: "gray", color: "white" }}
                    >
                      Reset
                    </Button>
                  </Col>

                  <Col span={4}>
                    <Button
                      type="primary"
                      onClick={() => navigate("/")}
                      style={{ backgroundColor: "#F90632", color: "white" }}
                    >
                      Cancelar
                    </Button>
                  </Col>
                  <Col span={4}>
                    <Button type="primary" htmlType="submit">
                      Submit
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};
