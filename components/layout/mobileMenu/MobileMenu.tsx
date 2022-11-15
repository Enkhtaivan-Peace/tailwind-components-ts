import React from "react";
import { IMobileMenu } from "./_interface";
import { useAppSelector } from "redux/hooks";
import { selectSidebarStore } from "redux/sidebar/sidebarSlice";
import Link from "next/link";

function MobileMenu(props: IMobileMenu): JSX.Element {
  const { isSidebarOpen } = useAppSelector(selectSidebarStore);
  const { open } = props;
  return (
    <div className={`mobileMenu ${isSidebarOpen ? "openMobileMenu" : ""}`}>
      <div className="mobileLinks">
        <Link href="/">home</Link>
        <Link href="/profile">profile</Link>
        <Link href="/product">product</Link>
        <Link href="/contact">contact</Link>
        <Link href="/bla">bla bla</Link>
      </div>
    </div>
  );
}

export default MobileMenu;
