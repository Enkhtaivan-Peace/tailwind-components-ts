import { IVariant, ISize } from "../_uiInterfaces";

export interface ISelectOption {
  label: string;
  value: string | number;
}

export interface ISelectbox extends IVariant, ISize {
  inputname: string;
  options: ISelectOption[];
  defaultValue: ISelectOption;
  value?: ISelectOption | null;
  handleSelect?: (value: ISelectOption) => void;
}
