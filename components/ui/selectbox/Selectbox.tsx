import React, { useState, useEffect, useRef } from "react";
import { ISelectbox, ISelectOption } from "./_interface";
import { FiChevronDown } from "react-icons/fi";
import { checkFocusBorderColor } from "../_uiHelpers";
import { useOnClickOutside } from "usehooks-ts";

function Selectbox(props: ISelectbox): JSX.Element {
  const { value, handleSelect, options } = props;
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const containerRef = useRef() as React.MutableRefObject<HTMLButtonElement>;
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

  const handleClickOutside = () => {
    setIsExpanded(false);
  };
  useOnClickOutside(containerRef, handleClickOutside);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target != containerRef.current) return;
      switch (e.code) {
        case "Enter":
        case "Space":
          setIsExpanded((prev) => !prev);
          if (isExpanded) setSelectOption(options[highlightedIndex]);
          break;
        case "ArrowUp":
        case "ArrowDown": {
          if (!isExpanded) {
            setIsExpanded(true);
            break;
          }
          const newValue = highlightedIndex + (e.code === "ArrowDown" ? 1 : -1);
          if (newValue >= 0 && newValue < options.length) {
            setHighlightedIndex(newValue);
          }
          break;
        }
        case "Escape":
          setIsExpanded(false);
          break;
      }
    };
    containerRef.current?.addEventListener("keydown", handler);

    return () => {
      containerRef.current?.removeEventListener("keydown", handler);
    };
  }, [isExpanded, highlightedIndex, options]);
  return (
    <div>
      <button
        ref={containerRef}
        className={`flex items-center  justify-between relative  w-full px-2 py-1 border ${checkFocusBorderColor(
          props
        )}
      bg-white rounded drop-shadow-md transition`}
        onClick={handleExpand}
        onBlur={() => setIsExpanded(false)}
      >
        <label className="cursor-pointer">{value?.label}</label>
        <FiChevronDown
          className={`${isExpanded ? "rotate-180" : "rotate-0"} transition`}
        />
        <ul
          className={`absolute top-9 left-0 w-full p-2  bg-white rounded-sm ${
            isExpanded ? "visible" : "hidden"
          } z-[99999]`}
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
              <span
                className={index === highlightedIndex ? " text-danger" : ""}
              >
                {option.label}
              </span>
            </li>
          ))}
        </ul>
      </button>
    </div>
  );
}

export default Selectbox;
