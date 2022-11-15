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

export const useRadioBox = (
  id: string, //name
  value: string | number | undefined | null,
  valid?: IValid<boolean | undefined>, //value
  change?: (value?: boolean) => void
) => {
  console.log("vaal", value);
  const { radioValue, validP } = useSelectorEq((state: ICommonsStore) => ({
    radioValue: state.ui.radioBox[id],
    validP: state.ui.validP,
  }));
  const dispatch = useDispatch();
  // const changeValid = useChangeValid();
  // const changeValueValid = useChangeValue(id + "_" + key);
  useEffect(() => {
    addInit(
      {
        type: UiType.RADIO_BOX,
        key: id,
        value: value ? +value : "",
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.RADIO_BOX, key: id }, () => {
        dispatch(rdxRemoveTotalUi(getRemove()));
        resetRemove();
      });
    };
  }, []);

  useEffect(() => {
    dispatch(
      rdxSetUi({ type: UiType.RADIO_BOX, key: id, value: value ? +value : "" })
    );
  }, [value]);

  return { radioValue };
};

export const useSetRadioBox = (id: string, key: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id + "_" + key, (value?: boolean) => {
    dispatch(
      rdxSetUi({
        type: UiType.RADIO_BOX,
        key: id,
        value: value,
      })
    );
  });

  return { changeValue };
};

export const useCheckboxObjValue = (id: string) => {
  const { radioboxObjValue } = useSelectorEq((state: ICommonsStore) => ({
    radioboxObjValue: state.ui.radioBox[id] ? state.ui.radioBox[id] : null,
  }));

  return { radioboxObjValue };
};

export const useRadioBoxValue = (id: string, key: string) => {
  const { radioBoxValue } = useSelectorEq((state: ICommonsStore) => ({
    radioBoxValue: state.ui.radioBox[id] ? state.ui.radioBox[id] : false,
  }));

  return { radioBoxValue };
};
// function rdxTotalRemoveUi(arg0: import("./_interfaces").IUIaction[]): any {
//   throw new Error("Function not implemented.");
// }
