/**
 * @createdBy Phill Anderson 2022/11/16
 */
import { IChildren } from "../_uiInterfaces";

export interface IFlex extends IChildren {
  column?: boolean;
  gap?: number;
  between?: boolean;
  className?: string;
  center?: ICenterObj;
}

export interface ICenterObj {
  x?: boolean;
  y?: boolean;
}
