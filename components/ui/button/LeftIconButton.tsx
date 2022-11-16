import React, { forwardRef } from "react";
import { IIconButton } from "./_interface";
import { checkButtonProps } from "./_helpers";

function LeftIconButton(
  props: IIconButton,
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  const { text, onClick, btnTextColor, icon } = props;

  const styleObj = {
    color: btnTextColor ? btnTextColor : "inherit",
  };

  const handleClick = () => {
    onClick && onClick();
  };
  return (
    <button
      ref={ref}
      style={styleObj}
      className={`iconButton ${checkButtonProps(props)}`}
      onClick={handleClick}
    >
      {icon} <p>{text}</p>
    </button>
  );
}

export default forwardRef(LeftIconButton);
