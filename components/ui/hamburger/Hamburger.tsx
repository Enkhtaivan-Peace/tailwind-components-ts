import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "redux/hooks";
import { selectSidebarStore, toggleSidebar } from "redux/sidebar/sidebarSlice";
import { IHamburger } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Hamburger(props: IHamburger): JSX.Element {
  const { onClick } = props;
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const { isSidebarOpen } = useAppSelector(selectSidebarStore);
  const handleClick = () => {
    // setIsClicked((prev) => !prev);
    onClick();
  };
  return (
    <div className="">
      <button
        className={`hamburger ${isSidebarOpen ? "openHamburger" : ""}`}
        onClick={handleClick}
      >
        <div />
        <div />
        <div />
      </button>
    </div>
  );
}

export default Hamburger;
