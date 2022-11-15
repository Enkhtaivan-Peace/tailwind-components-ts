import { IFontWeight, ISize, IText, IVariant } from "../_uiGlobalInterfaces";

export interface ITypography extends IText, IFontWeight, ISize, IVariant {
  fontSize?: number;
}
