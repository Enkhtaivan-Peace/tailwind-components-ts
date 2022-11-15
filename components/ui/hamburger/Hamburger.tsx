import React, { useState } from "react";
import { IHamburger } from "./_interface";

function Hamburger(props: IHamburger): JSX.Element {
  const { onClick } = props;
  const [isClicked, setIsClicked] = useState<boolean>(false);

  const handleClick = () => {
    setIsClicked((prev) => !prev);
    onClick();
  };
  return (
    <div className="">
      <button
        className={`hamburger ${isClicked ? "openHamburger" : ""}`}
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
