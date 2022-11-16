import React, { useState } from "react";
import { useInputText } from "common/ui/inputHooks";
import Input from "./Input";
import { IInput } from "./_interface";

function InputUI(props: IInput): JSX.Element {
  const { defaultValue, inputname, onChange } = props;
  const [inputValue, setInputValue] = useState<string | number | null>(
    defaultValue ? defaultValue : null
  );

  useInputText(inputname, inputValue);

  const handleChange = (e: React.ChangeEvent<any>) => {
    onChange && onChange!(e.target.value);
    setInputValue(e.target.value);
  };
  return <Input {...props} onChange={handleChange} />;
}

export default InputUI;
