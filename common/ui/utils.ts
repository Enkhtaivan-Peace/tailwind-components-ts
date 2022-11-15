import { useSelector, shallowEqual } from "react-redux";
import { IUIaction } from "./_interfaces";

export function useSelectorEq<STATE, T>(fn: (state: STATE) => T): T {
  return useSelector(fn, shallowEqual);
}

export type IUIActionValue =
  | undefined
  | string
  | number
  | boolean
  | Array<string>;

enum UiCenter {
  INIT = "init",
  REMOVE = "remove",
  DEFAULT = "default",
}
const center: { [key: string]: Array<IUIaction> } = {};
const codeCenter: { [key: string]: NodeJS.Timeout } = {};
center[UiCenter.INIT] = [];
center[UiCenter.REMOVE] = [];
export function getInit() {
  return center[UiCenter.INIT];
}
export function getRemove() {
  return center[UiCenter.REMOVE];
}
export function getUi(key?: string) {
  switch (key) {
    case undefined:
      return center[UiCenter.DEFAULT];
    default:
      return center[key];
  }
}
export function resetInit() {
  center[UiCenter.INIT] = [];
}
export function resetRemove() {
  center[UiCenter.REMOVE] = [];
}

export function resetUi(key?: string) {
  switch (key) {
    case undefined:
      center[UiCenter.DEFAULT] = [];
      break;
    default:
      center[key] = [];
      break;
  }
}

export function addInit(value: IUIaction, callBack?: () => void) {
  center[UiCenter.INIT].push(value);
  if (codeCenter[UiCenter.INIT] !== undefined) {
    clearTimeout(codeCenter[UiCenter.INIT]);
  }
  codeCenter[UiCenter.INIT] = setTimeout(() => {
    if (center[UiCenter.INIT].length > 0 && callBack !== undefined) {
      callBack();
      delete codeCenter[UiCenter.INIT];
    }
  }, 100);
}

export function removeEnd(value: IUIaction, callBack?: () => void) {
  center[UiCenter.REMOVE].push(value);
  if (codeCenter[UiCenter.REMOVE] !== undefined) {
    clearTimeout(codeCenter[UiCenter.REMOVE]);
  }
  codeCenter[UiCenter.REMOVE] = setTimeout(() => {
    if (center[UiCenter.REMOVE].length > 0 && callBack !== undefined) {
      callBack();
      delete codeCenter[UiCenter.REMOVE];
    }
  }, 100);
}

export function addUi(vo: IUIaction, key?: string) {
  switch (key) {
    case undefined:
      if (center[UiCenter.DEFAULT] === undefined) {
        center[UiCenter.DEFAULT] = [];
      }
      return center[UiCenter.DEFAULT].push(vo);
    default:
      if (center[key] === undefined) {
        center[key] = [];
      }
      return center[key].push(vo);
  }
}
