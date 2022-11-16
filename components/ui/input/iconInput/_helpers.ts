import { checkBorder, checkInputBorderRadius } from "../_helpers";
import { IIconInput } from "../_interface";
export function checkIconInputProps(
  props: IIconInput,
  isClicked: boolean,
  inputType?: string
): string {
  const { noBorder } = props;
  const borderRadius = checkInputBorderRadius(noBorder!);
  const border = checkBorder(inputType!);
  const focusInputBorderColor = checkDivFocusBorderColor(props, isClicked);
  const classes = [border, borderRadius, focusInputBorderColor].join(" ");
  return `rounded  ${classes} focus:outline-none `;
}
export function checkDivFocusBorderColor(
  props: IIconInput,
  isClicked: boolean
): string | void {
  if (props.primary && isClicked) return "border-primary";
  else if (props.secondary && isClicked) return "border-secondary";
  else if (props.danger && isClicked) return "border-danger";
  else if (props.warning && isClicked) return "border-warning";
  else if (props.success && isClicked) return "border-success";
  else if (props.info && isClicked) return "border-info";
  else if (props.bright && isClicked) return "border-bright";
  else if (props.disabled && isClicked) return "border-disabled";
  else return;
}
