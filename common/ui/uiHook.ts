import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { IUIaction, UiType } from "./_interfaces";
import { IUIActionValue, useSelectorEq } from "./utils";
import { rdxTotalSetUi } from "./uiStore";
import { getInit, resetInit, addUi, getUi, resetUi } from "./utils";

export const useInitUi = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  useEffect(() => {
    const init = getInit();
    if (init.length > 0) {
      dispatch(rdxTotalSetUi(init));
      resetInit();
    }
    return () => {};
  }, [location]);
};

export const useUiAction = (namespace?: string) => {
  const dispatch = useDispatch();
  const add = (type: UiType, key: string, value: IUIActionValue) => {
    addUi(
      {
        type: type,
        key: key,
        value: value,
      },
      namespace
    );
  };
  const commit = () => {
    const uiArr = getUi(namespace);
    if (uiArr && uiArr.length > 0) {
      dispatch(rdxTotalSetUi(uiArr));
      resetUi(namespace);
    }
  };
  return { add, commit };
};

export const useReset = () => {
  const dispatch = useDispatch();
  const resetTotal = (uiValue: { key: string; type: UiType; value: any }[]) => {
    const vArr: IUIaction[] = [];
    const temp = uiValue.map((item) => {
      console.log(item);
      return {
        key: item.key,
        type: item.type,
        value: item.value,
      };
    });
    dispatch(rdxTotalSetUi(vArr.concat(temp)));
  };
  return { resetTotal };
};
