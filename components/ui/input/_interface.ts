import { ISize, IVariant } from "../_uiInterfaces";

export interface IInput extends IVariant, ISize {
  id?: string;
  ref?: React.ForwardedRef<any>;
  placeholder?: string;
  defaultValue?: string | number;
  inputname: string;
  isError?: boolean;
  type?: string;
  noBorder?: boolean;
  fullWidth?: boolean;
  width?: number;
  onChange?: (e?: any) => void;
  onClick?: (e?: any) => void;
}

export interface IIconInput extends IInput {
  icon: JSX.Element;
  end?: boolean;
}
