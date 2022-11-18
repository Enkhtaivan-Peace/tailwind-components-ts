import Menu from "components/ui/menu/Menu";
import React, { useState } from "react";
import { useWindowSize } from "usehooks-ts";
import { ISidebar } from "./_interface";

function Sidebar(props: ISidebar): JSX.Element {
  const {} = props;
  const { width } = useWindowSize();
  return (
    <aside className="sidebar">
      <Menu />
    </aside>
  );
}

export default Sidebar;
