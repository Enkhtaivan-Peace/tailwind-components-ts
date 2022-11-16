/**
 * @createdBy Phill Anderson 2022/11/16
 */
import { IIconInput, IInput } from "./_interface";

export enum InputType {
  iconInput = "iconInput",
}

export function checkInputBorderRadius(noBorder: boolean): string {
  return noBorder ? "rounded-none" : "rounded";
}

function checkFocusBorderColor(props: IInput): string | void {
  if (props.primary) return "focus:border-primary";
  else if (props.secondary) return "focus:border-secondary";
  else if (props.danger) return "focus:border-danger";
  else if (props.warning) return "focus:border-warning";
  else if (props.success) return "focus:border-success";
  else if (props.info) return "focus:border-info";
  else if (props.bright) return "focus:border-bright";
  else if (props.disabled) return "focus:border-disabled";
  else return;
}

export function checkBorder(inputType: string): string | void {
  if (inputType && inputType === InputType.iconInput) return;
  return "border border-bright";
}

export function checkInputProps(props: IInput, inputType?: string): string {
  const { noBorder } = props;
  const borderRadius = checkInputBorderRadius(noBorder!);
  const border = checkBorder(inputType!);
  const focusInputBorderColor = checkFocusBorderColor(props);
  const classes = [border, borderRadius, focusInputBorderColor].join(" ");
  return `px-2 py-1 rounded  ${classes} focus:outline-none `;
}
