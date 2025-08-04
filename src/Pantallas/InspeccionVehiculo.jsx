import Nissan from "../componentes/Nissan";
import { Form, Button, Row } from "antd";
import Hyunday from "../componentes/Hyunday";
import Mazda from "../componentes/Mazda";
import { useParams } from "react-router-dom";
import { useGet, usePost, useDelete } from "../dataBase/Fetch";
import Lottie from "../componentes/Lottie";
import { useNavigate } from "react-router-dom";

export default () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const { data: vehiculosIngresados } = useGet(
    `http://localhost:3000/vehiculosIngresados/${id}`
  );
  const { postData } = usePost("http://localhost:3000/vehiculosInspeccionados");

  const { deleteById } = useDelete("http://localhost:3000/vehiculosIngresados");
  const navigate = useNavigate();

  const onFinish = (values) => {
    postData(Object.assign(values, vehiculosIngresados));
    (async () => deleteById(vehiculosIngresados.id))();
    navigate("/");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  if (vehiculosIngresados) {
    let body;
    switch (vehiculosIngresados["Marca del vehículo"]) {
      case "Hyundai":
        body = <Hyunday />;
        break;
      case "Nissan":
        body = <Nissan />;
        break;
      case "Mazda":
        body = <Mazda />;
        break;
    }
    return (
      <div className="heigh-max background ">
        <h2 style={{ color: "black" }}>Inspección de vehículos</h2>
        <Form
          form={form}
          name="basic"
          wrapperCol={{ span: 9 }}
          labelCol={{ span: 6 }}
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
          <h3>{vehiculosIngresados["Marca del vehículo"]}</h3>
          <h4>{`Placas: ${vehiculosIngresados["Placas"]}`}</h4>
          {body}
          <Row className="flex-end">
            <Button
              type="primary"
              style={{ backgroundColor: "#F90632", color: "white" }}
              onClick={() => {
                navigate("/");
              }}
            >
              Cancelar
            </Button>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Row>
        </Form>
      </div>
    );
  } else {
    return (
      <div className="background" style={{ width: "100vw", height: "100vh" }}>
        <Lottie size={"250px"} />
      </div>
    );
  }
};
