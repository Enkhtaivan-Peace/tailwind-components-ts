import Hamburger from "components/ui/hamburger/Hamburger";
import Icon from "components/ui/icon/Icon";
import React from "react";
import { IHeader } from "./_interface";
import { useWindowSize } from "usehooks-ts";
function Header(props: IHeader): JSX.Element {
  const { width } = useWindowSize();
  return (
    <div className=" flex  justify-between items-center p-4 bg-slate-200">
      <Icon />
      <Hamburger />
    </div>
  );
}

export default Header;
