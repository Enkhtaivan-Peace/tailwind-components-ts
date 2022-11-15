import React from "react";
import { IMobileMenu } from "./_interface";
import { useAppSelector } from "redux/hooks";
import { selectSidebarStore } from "redux/sidebar/sidebarSlice";
import MobileMenuLink from "./MobileMenuLink";

function MobileMenu(props: IMobileMenu): JSX.Element {
  const { isSidebarOpen } = useAppSelector(selectSidebarStore);
  const { open } = props;
  return (
    <div className={`mobileMenu ${isSidebarOpen ? "openMobileMenu" : ""}`}>
      <div className="mobileLinks">
        <MobileMenuLink text="home" href="/" />
        <MobileMenuLink text="menu 1" href="menu1" />
        <MobileMenuLink text="menu 2" href="menu2" />
        <MobileMenuLink text="menu 3" href="menu3" />
        <MobileMenuLink text="menu 4" href="menu4" />
        <MobileMenuLink text="menu 5" href="menu5" />
      </div>
    </div>
  );
}

export default MobileMenu;
