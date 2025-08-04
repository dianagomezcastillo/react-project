import React, { useState } from "react";
import { Button, Modal } from "antd";

export default ({ isModalOpen, setIsModalOpen }) => {
  const showModal = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <Modal
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={() => setIsModalOpen(false)}
        onCancel={setIsModalOpen(false)}
      >
        <p>Vehículo ingresado para revisión</p>
      </Modal>
    </>
  );
};
