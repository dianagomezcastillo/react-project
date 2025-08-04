import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useEffect, useState } from "react";

import Principal from "./Principal";
import IngresoVehiculo from "./IngresoVehiculo";
import InspeccionVehiculo from "./InspeccionVehiculo";

// import { nuevoSaludo } from "../dataBase/dataBase";

const Rutas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Principal />} />
        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        <Route path="/ingreso-vehiculo" element={<IngresoVehiculo />} />
        <Route
          path="/inspeccion-vehiculo/:id"
          element={<InspeccionVehiculo />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Rutas;
