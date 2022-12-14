import {
  IChildren,
  IFontWeight,
  ISize,
  IText,
  IVariant,
} from "../_uiInterfaces";

export interface ITypography extends IText, IFontWeight, ISize, IVariant {
  fontSize?: number;
  tooltip?: string;
}
export interface IMarquee extends IChildren {
  direction?: "left" | "right";
}
