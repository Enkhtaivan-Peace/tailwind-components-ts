import Menu from "components/ui/menu/Menu";
import { IMenuItem } from "components/ui/menu/_interface";
import React, { useState } from "react";
import { useWindowSize } from "usehooks-ts";
import { ISidebar } from "./_interface";

const menuItems: Array<IMenuItem> = [
  {
    text: "Admin Home",
    href: "/_admin",
  },
  {
    text: "Typography",
    href: "/_admin/typographyPage",
  },
  {
    text: "button",
    href: "/_admin/buttonPage",
  },
  {
    text: "grid",
    href: "/_admin/gridPage",
  },
  {
    text: "box",
    href: "/_admin/boxPage",
  },
  {
    text: "image",
    href: "/_admin/imgPage",
  },
  {
    text: "loader",
    href: "/_admin/loaderPage",
  },
  {
    text: "Forms",
    href: "/_admin/formPage",
  },
  {
    text: "formElements",
    href: "/_admin/formElementsPage",
  },
  {
    text: "ethers",
    href: "/_admin/ethersPage",
  },
  {
    text: "PreRenderingPages",
    href: "/_admin/preRenderingPages",
  },
  {
    text: "Cards",
    href: "/_admin/cardsPage",
  },
  {
    text: "swiper",
    href: "/_admin/swiperPage",
  },
  {
    text: "categoryFiltered menu",
    href: "/_admin/categoryFilterMenuPage",
  },
  {
    text: "SkeletonLoader",
    href: "/_admin/skeletonLoaderPage",
  },
  {
    text: "Optimization",
    href: "/_admin/optimizationPage",
  },
  {
    text: "Factory",
    href: "/_admin/factoryPage",
  },
  {
    text: "Dom Element position",
    href: "/_admin/windowPage",
  },
  {
    text: "Scrolling effects",
    href: "/_admin/scrollingEffectsPage",
  },
  {
    text: "Framer scrolling",
    href: "/_admin/framerScroll",
  },
  {
    text: "Framer Sliders",
    href: "/_admin/sliderPage",
  },
  {
    text: "List",
    href: "/_admin/listPage",
  },
];

function Sidebar(props: ISidebar): JSX.Element {
  const {} = props;
  const { width } = useWindowSize();
  return (
    <aside className="sidebar">
      <Menu column items={menuItems} />
    </aside>
  );
}

export default Sidebar;
