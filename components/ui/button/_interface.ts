import { IBorder, IFontWeight, ISize, IText, IVariant } from "../_uiInterfaces";
export interface IButton extends ISize, IVariant, IText, IFontWeight, IBorder {
  btnTextColor?: string;
  onClick?: () => void;
}

export interface IIconButton extends IButton {
  icon: JSX.Element;
}
