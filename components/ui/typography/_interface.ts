import { IFontWeight, ISize, IText, IVariant } from "../_uiInterfaces";

export interface ITypography extends IText, IFontWeight, ISize, IVariant {
  fontSize?: number;
}
