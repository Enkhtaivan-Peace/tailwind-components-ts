import React from "react";
import MenuItem from "./MenuItem";
import { IMenu } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Menu(props: IMenu): JSX.Element {
  const {} = props;

  return (
    <nav className="menu">
      <MenuItem text="Home" href="/" />
      <MenuItem text="Typography" href="/typographyPage" />
      <MenuItem text="button" href="/buttonPage" />
      <MenuItem text="grid" href="/gridPage" />
      <MenuItem text="box" href="/boxPage" />
      <MenuItem text="image" href="/imgPage" />
      <MenuItem text="loader" href="/loaderPage" />
      <MenuItem text="formElements" href="/formElementsPage" />
      <MenuItem text="ethers" href="/ethersPage" />
    </nav>
  );
}

export default Menu;
