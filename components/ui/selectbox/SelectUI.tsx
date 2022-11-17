import React, { useState, useEffect } from "react";
import { useSelectBox } from "common/ui/selectBoxHooks";
import Selectbox from "./Selectbox";
import { ISelectbox, ISelectOption } from "./_interface";

function SelectUI(props: ISelectbox): JSX.Element {
  const { defaultValue, options, inputname } = props;
  const [select, setSelect] = useState<ISelectOption | null>(null);
  useSelectBox(inputname, select);

  const handleSelect = (option: any) => {
    setSelect(option);
  };

  useEffect(() => {
    setSelect(defaultValue ? defaultValue : options[0]);
  }, []);
  return <Selectbox {...props} handleSelect={handleSelect} value={select} />;
}

export default SelectUI;
