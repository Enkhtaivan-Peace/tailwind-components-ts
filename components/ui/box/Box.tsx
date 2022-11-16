import React from "react";
import { IBox } from "./_interface";
function Box(props: IBox) {
  const { children, bgColor } = props;

  const styleObj = {
    background: bgColor,
  };
  return (
    <div className=" shadow-sm" style={styleObj}>
      {children}
    </div>
  );
}

export default Box;
