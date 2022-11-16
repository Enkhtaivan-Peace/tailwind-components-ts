import React, { forwardRef } from "react";
import { IIconButton } from "./_interface";
import { checkButtonProps } from "./_helpers";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function RightIconButton(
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
      <p>{text}</p>
      {icon}
    </button>
  );
}

export default forwardRef(RightIconButton);
