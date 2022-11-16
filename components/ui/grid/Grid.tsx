/**
 * @createdBy Phill Anderson 2022/11/15
 */
import React from "react";
import { checkGridProps } from "./_helpers";
import { IGrid } from "./_interface";
function Grid(props: IGrid): JSX.Element {
  const { children, gap, minmax } = props;
  const styleObj = {
    display: "grid",
    height: "fitContent",
    gridTemplateColumns: `repeat(auto-fit, minmax(${
      minmax ? minmax : 250
    }px, 1fr))`,
    gap: gap ? gap : 0,
  };
  return <div style={styleObj}>{children}</div>;
}

export default Grid;
