/**
 * @createdBy Phill Anderson 2022/11/15
 */
import React from "react";
import Hamburger from "components/ui/hamburger/Hamburger";
import Icon from "components/ui/icon/Icon";
import { IHeader } from "./_interface";
import { useAppDispatch } from "redux/hooks";
import { toggleSidebar } from "redux/sidebar/sidebarSlice";

function Header(props: IHeader): JSX.Element {
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };
  return (
    <header className=" header">
      <Icon />
      <Hamburger onClick={handleClick} />
    </header>
  );
}

export default Header;
