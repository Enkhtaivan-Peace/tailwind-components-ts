import React, { forwardRef } from "react";
import { IInput } from "./_interface";
import { checkInputProps } from "./_helpers";
function Input(
  props: IInput,
  ref: React.ForwardedRef<HTMLInputElement>
): JSX.Element {
  const { placeholder, id, defaultValue, onChange, width, disabled } = props;

  const styleObj = {
    width: width ? width : "100%",
  };
  return (
    <input
      style={styleObj}
      className={checkInputProps(props)}
      ref={ref}
      id={"input_" + id}
      aria-label={placeholder ? placeholder : "aria-label-text"}
      placeholder={placeholder}
      defaultValue={defaultValue}
      onChange={onChange}
      disabled={disabled ? true : false}
    />
  );
}

export default forwardRef(Input);
