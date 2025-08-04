import { useNavigate } from "react-router-dom";
import MyCard from "../componentes/Card";
import { useState } from "react";
import { Row, Col, Card, Button } from "antd";
import { useGet } from "../dataBase/Fetch";
import Lottie from "../componentes/Lottie";
import { PlusOutlined } from "@ant-design/icons";

const Principal = () => {
  const [selectedCar, setSelectedCar] = useState({});
  const navigate = useNavigate();

  const { data: vehiculosIngresados, isPending } = useGet(
    "http://localhost:3000/vehiculosIngresados"
  );

  // console.log("IMPRIMIENDO!");
  // variable();

  return (
    <div className="background heigh-100">
      <Row style={{ height: "100px" }} className="justify-center">
        <Col span={16}>
          <h1> Bienvenidos!</h1>
        </Col>

        <Col span={8}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/ingreso-vehiculo")}
          >
            Agregar carro para inspeccionar
          </Button>
        </Col>
      </Row>

      <Row style={{ display: "flex", justifyContent: "center" }}></Row>

      <h3 style={{ padding: "25px" }}>Vehículos para inspeccionar:</h3>
      <Row>
        <Col span={12}>
          <div className="listado">
            {isPending && <Lottie size={"100px"} />}
            {vehiculosIngresados &&
              vehiculosIngresados.map((value) => {
                return (
                  <MyCard
                    objeto={value}
                    key={value.id}
                    setSelectedCar={setSelectedCar}
                  />
                );
              })}
          </div>
        </Col>
        <Col span={12}>
          <div className="listado">
            <Card
              title={selectedCar ? `Placas:${selectedCar.Placas}` : ""}
              style={{
                display:
                  selectedCar && Object.keys(selectedCar).length === 0
                    ? "None"
                    : "block",
                width: "100%",
              }}
            >
              {selectedCar ? (
                Object.keys(selectedCar)
                  .filter((item) => item !== "id")
                  .map((item) => (
                    <p key={item}>
                      {<b>{item}</b>}
                      {`:${selectedCar[item]}`}
                    </p>
                  ))
              ) : (
                <></>
              )}
              <Button
                type="primary"
                onClick={() => {
                  navigate(`/inspeccion-vehiculo/${selectedCar.id}`);
                }}
              >
                Inspeccionar
              </Button>
            </Card>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Principal;
