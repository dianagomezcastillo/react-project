import { Card } from "antd";

export default ({ objeto = {}, setSelectedCar }) => {
  const handleClik = () => {
    setSelectedCar((prev) => {
      return prev === objeto ? {} : objeto;
    });
  };

  return (
    <Card
      title={`Placas: ${objeto.Placas}`}
      onClick={handleClik}
      key={objeto.id}
      style={{ width: "75%" }}
      className="no-body"
    />
  );
};
