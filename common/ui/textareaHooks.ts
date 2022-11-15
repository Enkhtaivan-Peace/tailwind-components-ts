import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelectorEq } from "./utils";
import { addInit, resetInit, getInit, removeEnd, getRemove } from "./utils";
import { IValid, UiType } from "./_interfaces";
import { rdxTotalSetUi, rdxSetUi, rdxRemoveTotalUi } from "./uiStore";
import { useChangeValue, useValid } from "./useValid";
import { ICommonsStore } from "../store/commonStore";

export const useTextareaValue = (id: string) => {
  const { textareaValue } = useSelectorEq((state: ICommonsStore) => ({
    textareaValue: state.ui.textarea[id],
  }));
  return { textareaValue };
};

export const useTextarea = (
  id: string,
  value?: string | number | null,
  valid?: IValid<string>,
  init?: string,
  callBack?: (value?: string) => void
) => {
  const { textareaValue } = useTextareaValue(id);
  const dispatch = useDispatch();
  useEffect(() => {
    console.log("textarea store - д үүслээ");
    addInit(
      {
        type: UiType.TEXTAREA,
        key: id,
        value: value ? value : "",
      },
      () => {
        dispatch(rdxTotalSetUi(getInit()));
        resetInit();
      }
    );
    return () => {
      removeEnd({ type: UiType.TEXTAREA, key: id }, () => {
        dispatch(rdxRemoveTotalUi(getRemove()));
      });
    };
  }, []);

  // textarea - ийн утга өөрчлөгдөхөд redux - ийг нь update хийнэ
  useEffect(() => {
    dispatch(
      rdxSetUi({ type: UiType.TEXTAREA, key: id, value: value ? value : "" })
    );
  }, [value]);
  return { textareaValue };
};

export const useSetTextarea = (id: string) => {
  const dispatch = useDispatch();
  const { changeValue } = useChangeValue(id, (value?: string) => {
    dispatch(rdxSetUi({ type: UiType.TEXTAREA, key: id, value: value }));
  });
  return { changeValue };
};
