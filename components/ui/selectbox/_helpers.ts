/**
 * @createdBy Phill Anderson 2022/11/17
 */

import { checkBorderColor } from "../_uiHelpers";
import { ISelectbox } from "./_interface";

export function checkSelectBoxProps(props: ISelectbox): string {
  const selectBorderColor = checkBorderColor(props);
  const classes = [selectBorderColor].join(" ");
  return classes;
}
