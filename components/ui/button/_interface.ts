import { IBorder, IFontWeight, ISize, IText, IVariant } from "../_uiInterfaces";

/**
 * @createdBy Phill Anderson 2022/11/15
 */
export interface IButton extends ISize, IVariant, IText, IFontWeight, IBorder {
  btnTextColor?: string;
}
