import React from "react";
import { checkButtonProps } from "./_helpers";
import { IButton } from "./_interface";
/**
 * @createdBy Phill Anderson 2022/11/15
 */
function Button(props: IButton): JSX.Element {
  const { text, btnTextColor } = props;
  return (
    <button
      className={checkButtonProps(props)}
      style={{ color: btnTextColor ? btnTextColor : "inherit" }}
    >
      {text}
    </button>
  );
}

export default Button;
