import React from "react";
import { useAppDispatch } from "redux/hooks";
import { toggleSidebar } from "redux/sidebar/sidebarSlice";
import { IHeaderMaterial } from "./_interface";

function Header(props: IHeaderMaterial): JSX.Element {
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(toggleSidebar({}));
  };
  return <header className="header">Header</header>;
}

export default Header;
