import { IValid, UiType } from "./_interfaces";
import { useSelectorEq } from "./utils";
import { useDispatch } from "react-redux";
import React, { useEffect } from "react";
import { rdxTotalSetUi, rdxRemoveTotalUi, rdxSetUi } from "./uiStore";
import { getInit, resetInit, removeEnd, getRemove, resetRemove } from "./utils";
import { addInit } from "./utils";
import { useChangeValue, useValid } from "./useValid";
import { ICommonsStore } from "../store/commonStore";
export const useSelectBox = (
  id: string,
  value?: any,
  valid?: IValid<string | number | undefined>,
  init?: string | number,
  callBack?: (value?: string | number, keyName?: string) => void
) => {
  const { selectValue } = useSelectorEq((state: ICommonsStore) => ({
    selectValue: state.ui.selectBox[id],
  }));
  const dispatch = useDispatch();
  useEffect(() => {
    console.log("id:", id);
    addInit(
      {
        type: UiType.SELECT_BOX,
        key: id,
        value:
          init !== undefined
            ? init
            : selectValue !== undefined
            ? selectValue
            : undefined,
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.SELECT_BOX, key: id }, () => {
        dispatch(rdxRemoveTotalUi(getRemove()));
        resetRemove();
      });
    };
  }, []);

  useEffect(() => {
    dispatch(
      rdxSetUi({ type: UiType.SELECT_BOX, key: id, value: value ? value : "" })
    );
  });
  // const { changeValue } = useValid(
  //   id,
  //   valid,
  //   (value?: string | number, keyName?: string) => {
  //     dispatch(rdxSetUi({ type: UiType.SELECT_BOX, key: id, value: value }));
  //     if (callBack) {
  //       callBack(value, keyName);
  //     }
  //   },
  //   init !== undefined
  //     ? init
  //     : selectValue !== undefined
  //     ? selectValue
  //     : undefined
  // );
  return { selectValue };
};

/**
 * Used when the Valid value is clearly defined when the value is changed exceptionally
 * Connect to SelectBox or UiSelectBox and use it when there is a part that changes the value from the outside
 * @param id
 */
export const useSetSelectBox = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string | number) => {
    dispatch(rdxSetUi({ type: UiType.SELECT_BOX, key: id, value: value }));
  });
  return { changeValue };
};

export const useSelectBoxValue = (id: string) => {
  const { selectValue } = useSelectorEq((state: ICommonsStore) => ({
    selectValue: state.ui.selectBox[id],
  }));
  return { selectValue };
};
