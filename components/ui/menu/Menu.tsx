import React from "react";
import MenuItem from "./MenuItem";
import { IMenu } from "./_interface";
function Menu(props: IMenu): JSX.Element {
  const {} = props;

  return (
    <nav className="menu">
      <MenuItem text={"Home"} href={"/"} />
      <MenuItem text={"Typography"} href={"/typography"} />
      <MenuItem text={"button"} href={"/button"} />
      <MenuItem text={"grid"} href={"/grid"} />
    </nav>
  );
}

export default Menu;
