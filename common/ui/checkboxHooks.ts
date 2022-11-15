import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { ICommonsStore } from "../store/commonStore";
import { rdxTotalSetUi, rdxSetUi, rdxRemoveTotalUi } from "./uiStore";
import { useChangeValid, useChangeValue, useValid } from "./useValid";
import {
  addInit,
  getInit,
  getRemove,
  removeEnd,
  resetInit,
  resetRemove,
  useSelectorEq,
} from "./utils";
import { IUIaction, IValid, UiType } from "./_interfaces";

export const useCheckBox = (
  id: string, //name
  key: string, // id
  init?: string | boolean,
  valid?: IValid<boolean | undefined>, //value
  change?: (value?: boolean) => void
) => {
  console.log("init: ", init);
  const { checkValue, validP } = useSelectorEq((state: ICommonsStore) => ({
    checkValue: state.ui.checkBox[id],
    validP: state.ui.validP,
  }));
  const dispatch = useDispatch();
  // const changeValid = useChangeValid();
  // const changeValueValid = useChangeValue(id + "_" + key);
  useEffect(() => {
    addInit(
      {
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: init! },
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.CHECK_BOX, key: id, value: key }, () => {
        dispatch(rdxRemoveTotalUi(getRemove()));
        resetRemove();
      });
    };
  }, []);

  useEffect(() => {
    dispatch(rdxSetUi({ type: UiType.CHECK_BOX, key: id, value: init! }));
  }, [init]);

  return { checkValue };
};

export const useSetCheckbox = (id: string, key: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id + "_" + key, (value?: boolean) => {
    dispatch(
      rdxSetUi({
        type: UiType.CHECK_BOX,
        key: id,
        value: { key: key, value: value! },
      })
    );
  });

  return { changeValue };
};

export const useCheckboxObjValue = (id: string) => {
  const { checkboxObjValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxObjValue: state.ui.checkBox[id] ? state.ui.checkBox[id] : null,
  }));

  return { checkboxObjValue };
};

export const useCheckboxValue = (id: string, key: string) => {
  const { checkboxValue } = useSelectorEq((state: ICommonsStore) => ({
    checkboxValue: state.ui.checkBox[id] ? state.ui.checkBox[id] : false,
  }));

  return { checkboxValue };
};
// function rdxTotalRemoveUi(arg0: import("./_interfaces").IUIaction[]): any {
//   throw new Error("Function not implemented.");
// }
