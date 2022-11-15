import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelectorEq } from "./utils";
import { addInit, resetInit, getInit, removeEnd, getRemove } from "./utils";
import { IValid, UiType } from "./_interfaces";
import { rdxTotalSetUi, rdxSetUi, rdxRemoveTotalUi } from "./uiStore";
import { useChangeValue, useValid } from "./useValid";
import { ICommonsStore } from "../store/commonStore";

export const useInputValue = (id: string) => {
  const { inputTextValue } = useSelectorEq((state: ICommonsStore) => ({
    inputTextValue: state.ui.inputText[id],
  }));
  return { inputTextValue };
};

export const useInputText = (
  id: string,
  value?: string | number | null,
  valid?: IValid<string>,
  init?: string,
  callBack?: (value?: string) => void
) => {
  const { inputTextValue } = useInputValue(id);
  const dispatch = useDispatch();
  useEffect(() => {
    console.log("input store - д үүслээ");
    addInit(
      {
        type: UiType.INPUT_TEXT,
        key: id,
        value: init ? init : value ? value : "",
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.INPUT_TEXT, key: id }, () => {
        dispatch(rdxRemoveTotalUi(getRemove()));
      });
    };
  }, []);

  // input - ийн утга өөрчлөгдөхөд redux - ийг нь update хийнэ
  useEffect(() => {
    dispatch(
      rdxSetUi({ type: UiType.INPUT_TEXT, key: id, value: value ? value : "" })
    );
  }, [value]);
  return { inputTextValue };
};

export const useSetInput = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string) => {
    dispatch(rdxSetUi({ type: UiType.INPUT_TEXT, key: id, value: value }));
  });
  return { changeValue };
};
