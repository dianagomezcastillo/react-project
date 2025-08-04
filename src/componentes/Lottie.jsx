import Lottie from "lottie-react";
import animationData from "../../public/lotties/loader.json";

export default ({ size }) => {
  return (
    <div className="justify-center ">
      <Lottie
        animationData={animationData}
        loop={true}
        style={{
          width: size,
          height: size,
        }}
      />
    </div>
  );
};
