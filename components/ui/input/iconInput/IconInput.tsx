import React, { forwardRef, useState, useCallback } from "react";
import { IIconInput } from "../_interface";
import { checkInputProps } from "../_helpers";
import { checkDivFocusBorderColor, checkIconInputProps } from "./_helpers";
function IconInput(
  props: IIconInput,
  ref: React.ForwardedRef<HTMLInputElement>
): JSX.Element {
  const { placeholder, id, defaultValue, onChange, disabled, icon, end } =
    props;

  const [isClicked, setIsClicked] = useState<boolean>(false);
  const handleFocus = useCallback(() => {
    setIsClicked(true);
  }, [isClicked]);
  const handleBlur = useCallback(() => {
    setIsClicked(false);
  }, [isClicked]);

  return (
    <div
      className={`iconInput ${
        end ? "flex-row-reverse" : ""
      } ${checkIconInputProps(props, isClicked)} `}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {icon}
      <input
        className={`w-full ${checkInputProps(props, "iconInput")}`}
        ref={ref}
        id={"input_" + id}
        aria-label={placeholder ? placeholder : "aria-label-text"}
        placeholder={placeholder}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled ? true : false}
      />
    </div>
  );
}

export default forwardRef(IconInput);
