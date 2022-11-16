import React from "react";
import { checkGridProps } from "./_helpers";
import { IGrid } from "./_interface";
function Grid(props: IGrid): JSX.Element {
  const { children, gap } = props;
  const styleObj = {
    gap: gap ? gap : 0,
  };
  return (
    <div className="customGrid" style={styleObj}>
      {children}
    </div>
  );
}

export default Grid;
