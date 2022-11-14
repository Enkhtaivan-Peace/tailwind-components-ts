import React from "react";
import { IHamburger } from "./_interface";

function Hamburger(props: IHamburger): JSX.Element {
  const {} = props;
  return (
    <div>
      <button className="hamburger">
        <div className=" flex flex-col w-5  ">
          <span>1</span>
          <span>2</span>
          <span>3</span>
        </div>
      </button>
    </div>
  );
}

export default Hamburger;
