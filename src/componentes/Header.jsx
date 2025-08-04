import React, { useState } from "react";

const Header = ( props) => {
  return (
    <div>
      <div className="header" />
      {props.children}
    </div>
  );
};

export default Header;
