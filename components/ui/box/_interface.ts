import { IBackground, IChildren } from "../_uiInterfaces";

export interface IBox extends IChildren, IBackground {
  shadow?: boolean;
}
