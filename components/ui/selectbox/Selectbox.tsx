import React, { FC, useState, useEffect } from "react";
import { ISelectbox, ISelectOption } from "./_interface";
import { FiChevronDown } from "react-icons/fi";
import { checkFocusBorderColor } from "../_uiHelpers";
function Selectbox(props: ISelectbox) {
  const { value, handleSelect, options } = props;
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const handleExpand = () => {
    setIsExpanded((prev) => !prev);
  };
  const setSelectOption = (option: ISelectOption) => {
    if (option !== value) handleSelect!(option);
  };
  const handleOptionSelect = (option: ISelectOption, index: number) => {
    setSelectOption(option);
    setIsExpanded(false);
    setHighlightedIndex(index);
  };
  return (
    <button
      className={`flex items-center justify-between relative w-full px-2 py-1 border ${checkFocusBorderColor(
        props
      )} bg-white rounded drop-shadow-md transition`}
      onClick={handleExpand}
    >
      <label className="cursor-pointer">{value?.label}</label>
      <FiChevronDown
        className={`${isExpanded ? "rotate-180" : "rotate-0"} transition`}
      />
      <ul
        className={`absolute top-9 left-0 w-full p-2 bg-white rounded-sm ${
          isExpanded ? "visible" : "hidden"
        }`}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            onClick={(e) => {
              e.stopPropagation();
              handleOptionSelect(option, index);
            }}
            onMouseEnter={() => setHighlightedIndex(index)}
          >
            {option.label}
          </li>
        ))}
      </ul>
    </button>
  );
}

export default Selectbox;
