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
      <MenuItem text="Admin Home" href="/_admin/adminLandingPage" />
      <MenuItem text="Typography" href="/_admin/typographyPage" />
      <MenuItem text="button" href="/_admin/buttonPage" />
      <MenuItem text="grid" href="/_admin/gridPage" />
      <MenuItem text="box" href="/_admin/boxPage" />
      <MenuItem text="image" href="/_admin/imgPage" />
      <MenuItem text="loader" href="/_admin/loaderPage" />
      <MenuItem text="formElements" href="/_admin/formElementsPage" />
      <MenuItem text="ethers" href="/_admin/ethersPage" />
      <MenuItem text="PreRenderingPages" href="/_admin/preRenderingPages" />
      <MenuItem text="Cards" href="/_admin/cardsPage" />
      <MenuItem text="swiper" href="/_admin/swiperPage" />
    </nav>
  );
}

export default Menu;
