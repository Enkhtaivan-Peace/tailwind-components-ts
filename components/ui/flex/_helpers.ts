/**
 * @createdBy Phill Anderson 2022/11/16
 */
import { IFlex } from "./_interface";

function checkDirection(column: boolean): string {
  return column ? "flex-col" : "flex-row";
}

export function checkFlexProps(props: IFlex): string {
  const direction = checkDirection(props.column!);
  const classes = [direction].join(" ");
  return classes;
}
