import React from "react";
import { IImg } from "./_interface";

function Img(props: IImg) {
  const { src, alt, width, height, square } = props;
  return (
    <img
      src={src}
      alt={alt}
      width={width ? width : "100%"}
      height={height ? height : "100%"}
      className={`object-cover ${square ? "aspect-square" : "aspect-video"}`}
    />
  );
}

export default Img;
