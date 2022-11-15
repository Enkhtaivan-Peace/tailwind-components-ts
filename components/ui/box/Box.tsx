import React from "react";
import { IBox } from "./_interface";
function Box(props: IBox) {
  const { children } = props;
  return <div className=" shadow-sm">{children}</div>;
}

export default Box;
