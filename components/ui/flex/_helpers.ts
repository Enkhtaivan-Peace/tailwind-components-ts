/**
 * @createdBy Phill Anderson 2022/11/16
 */
import { IFlex } from "./_interface";

function checkDirection(column: boolean): string {
  return column ? "flex-col" : "flex-row";
}

function className(padding: string): string {
  return padding;
}

export function checkFlexProps(props: IFlex): string {
  const direction = checkDirection(props.column!);
  const justifyContent = props.between ? "justify-between" : "";
  const classNames = className(props.className!);
  const classes = [direction, justifyContent, classNames].join(" ");
  return classes;
}
