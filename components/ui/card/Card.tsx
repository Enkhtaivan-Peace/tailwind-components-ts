import React from "react";
import { ICard } from "./_interface";

function Card(props: ICard): JSX.Element {
  const { children, href, colSpan, rowSpan, square, bordered } = props;
  const styleObj = {
    gridColumn: `span ${colSpan ? colSpan : 1}`,
    gridRow: `span ${rowSpan ? rowSpan : 1}`,
  };
  return (
    <div
      style={styleObj}
      className={`w-full h-full rounded-xl overflow-hidden ${
        bordered ? "border border-bright" : ""
      }`}
    >
      {children}
    </div>
  );
}

export default Card;
