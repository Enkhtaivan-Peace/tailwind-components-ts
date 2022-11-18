import React from "react";
import { IGradientLayer } from "./_interface";

function GradientLayer(props: IGradientLayer): JSX.Element {
  return (
    <div className=" w-full h-full absolute top-0 left-0 bg-gradient-to-b from-transparentWhite to-transparentBlack text-left flex items-end px-[8%] py-[6%] text-white z-30"></div>
  );
}

export default GradientLayer;
