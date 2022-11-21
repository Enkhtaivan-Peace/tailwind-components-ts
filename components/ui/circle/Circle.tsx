import React from "react";
import { ICircle } from "./_interface";
import Image from "next/image";
import { checkBackgroundColor } from "../_uiHelpers";

function Circle(props: ICircle): JSX.Element {
  const { children } = props;
  return (
    <div className={`circle ${checkBackgroundColor(props)}`}>{children}</div>
  );
}

export default Circle;
