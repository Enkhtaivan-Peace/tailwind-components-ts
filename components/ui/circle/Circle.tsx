import React from "react";
import { ICircle } from "./_interface";
import { checkCircleProps } from "./_helpers";

function Circle(props: ICircle): JSX.Element {
  const { children, width } = props;

  const style = {
    width: width ? width : "auto",
    height: width ? width : "auto",
  };
  return (
    <div style={style} className={`circle ${checkCircleProps(props)}`}>
      {children}
    </div>
  );
}

export default Circle;
