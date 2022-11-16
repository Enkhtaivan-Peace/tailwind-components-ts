import React, { useState } from "react";
import { useInputText } from "common/ui/inputHooks";
import { IIconInput } from "../_interface";
import IconInput from "./IconInput";

function IconInputUI(props: IIconInput) {
  const { defaultValue, inputname, onChange } = props;
  const [inputValue, setInputValue] = useState<string | number | null>(
    defaultValue ? defaultValue : null
  );
  useInputText(inputname, inputValue);
  const handleChange = (e: React.ChangeEvent<any>) => {
    onChange && onChange!(e.target.value);
    setInputValue(e.target.value);
  };
  return <IconInput {...props} onChange={handleChange} />;
}

export default IconInputUI;
