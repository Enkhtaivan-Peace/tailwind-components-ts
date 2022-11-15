export enum UiType {
  INPUT_TEXT = 1,
  RADIO_BOX = 2,
  SELECT_BOX = 5,
  CHECK_BOX = 6,
  CHECK_BOX_GROUP = 8,
  BUTTON = 7,
  TEXTAREA = 9,
  GRID_CHECKBOX = 10,
  CODE_BOOK = 20,
  VALID = 99,
}
export type IUiActionValue =
  | undefined
  | string
  | number
  | boolean
  | Array<string>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | Array<any>
  | {
      key: string;
      value: string | boolean | { label: string; value: number | string };
    };
export interface IUIaction {
  type: UiType;
  key: string;
  display?: boolean;
  isAll?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  valid?: IValid<any>;
  value?: IUiActionValue;
}

export enum ValidType {
  EMAIL = "email",
  PASSWORD = "password",
  NUMBER = "number",
  TEL = "tel",
  SELECT = "select",
  TEXT = "text",
  BOOLEAN = "boolean",
}
export interface IValid<T> {
  type?: ValidType;
  required?: boolean;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  emoji?: boolean;
  message?: string;
  useValid?: (value?: T) => boolean;
}
export interface IUi {
  valid: { [key: string]: { display?: boolean; value?: boolean } };
  validP: { [key: string]: IValid<any> };
  inputText: { [key: string]: string | undefined };
  radioBox: { [key: string]: string | number | undefined };
  // checkBox: { [key: string]: { [key: string]: string | boolean } };
  checkBox: { [key: string]: string | boolean | undefined };
  selectBox: { [key: string]: number | string | undefined };
  button: { [key: string]: boolean };
  textarea: { [key: string]: string | undefined };
}
