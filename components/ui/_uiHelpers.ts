/**
 * @createdBy Phill Anderson 2022/11/15
 */
export function checkFontSize(props: any): string | void {
  if (props.xs) return " text-xs";
  else if (props.sm) return " text-sm";
  else if (props.md) return " text-base";
  else if (props.lg) return " text-lg";
  else if (props.xl) return " text-xl";
  else if (props.xxl) return " text-2xl";
  else return;
}

export function checkCustomFontSize(props: any): string | void {
  if (props.fontSize) return "text-[" + props.fontSize + "px]";
  else return;
}

export function checkFontWeight(
  props: any,
  isTitle: boolean = false
): string | void {
  if (props.thin) return "font-thin";
  else if (props.extraLight) return "font-extraLight";
  else if (props.light) return "font-light";
  else if (props.normal) return "font-normal";
  else if (props.medium) return "font-medium";
  else if (props.semiBold) return "font-semibold";
  else if (props.bold) return "font-bold";
  else if (props.extraBold) return "font-extrabold";
  else return isTitle ? "font-semibold" : "";
}

export function checkItalic(props: any): string | void {
  if (props.italic) return " italic";
  else return;
}

export function checkColor(props: any): string | void {
  if (props.primary) return "text-primary";
  else if (props.secondary) return "text-secondary";
  else if (props.warning) return "text-warning";
  else if (props.danger) return "text-danger";
  else if (props.info) return "text-info";
  else if (props.success) return "text-success";
  else if (props.bright) return "text-bright";
  else if (props.white) return "text-white";
  else if (props.disabled) return "text-disabled";
  else return;
}

export function checkBackgroundColor(props: any): string | void {
  if (props.primary) return "bg-primary";
  else if (props.secondary) return "bg-secondary";
  else if (props.warning) return "bg-warning";
  else if (props.danger) return "bg-danger";
  else if (props.info) return "bg-info";
  else if (props.success) return "bg-success";
  else if (props.bright) return "bg-bright";
  else if (props.dark) return "bg-black";
  else if (props.disabled) return "bg-disabled";
  else return;
}

export function checkBorderColor(props: any): string | void {
  if (props.primary) return "border-primary";
  else if (props.secondary) return "border-secondary";
  else if (props.danger) return "border-danger";
  else if (props.warning) return "border-warning";
  else if (props.success) return "border-success";
  else if (props.info) return "border-info";
  else if (props.bright) return "border-bright";
  else if (props.disabled) return "border-disabled";
  else return;
}

export function checkFocusBorderColor(props: any): string | void {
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

export function checkWidthHeight(width: number, height: number): string | void {
  if (width | height) {
    return `w-[${width}px] h-[${height}px]`;
  }
  return;
}
