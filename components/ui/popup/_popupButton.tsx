import React from "react";
import { IPopupButton } from "./_interface";

function PopupButton({ text, bgColor, onClick }: IPopupButton): JSX.Element {
  return (
    <button
      onClick={onClick}
      className={`w-full text-white bg-[${bgColor}] py-4`}
    >
      {text}
    </button>
  );
}

export default PopupButton;
