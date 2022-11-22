import React from "react";
import { IIconButton } from "./_interface";
import { checkButtonProps } from "./_helpers";

function IconButton(props: IIconButton) {
  const { text, onClick, btnTextColor, icon } = props;

  return (
    <button
      onClick={onClick}
      className={`iconButton ${checkButtonProps(props)}`}
    >
      {icon}
    </button>
  );
}

export default IconButton;
