import React from "react";
import { checkButtonProps } from "./_helpers";
import { IButton } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Button(props: IButton): JSX.Element {
  const { text, btnTextColor, onClick } = props;

  const styleObj = { color: btnTextColor ? btnTextColor : "inherit" };

  const handleClick = () => {
    onClick && onClick();
  };
  return (
    <button
      className={checkButtonProps(props)}
      style={styleObj}
      onClick={handleClick}
    >
      {text}
    </button>
  );
}

export default Button;
