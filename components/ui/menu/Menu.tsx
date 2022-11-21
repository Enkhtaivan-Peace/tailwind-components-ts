import React, { useId } from "react";
import MenuItem from "./MenuItem";
import { IMenu } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Menu(props: IMenu): JSX.Element {
  const { column, items } = props;
  return (
    <nav className={`flex ${column ? " flex-col" : "flex-row"}`}>
      {items?.length > 0 &&
        items.map((item, idx) => <MenuItem key={item.text + idx} {...item} />)}
    </nav>
  );
}

export default Menu;
