/**
 * @createdBy Phill Anderson 2022/11/15
 */
function checkFontSize(props: any): string | void {
  if (props.xs) return " text-xs";
  else if (props.sm) return " text-sm";
  else if (props.md) return " text-base";
  else if (props.lg) return " text-lg";
  else if (props.xl) return " text-xl";
  else if (props.xxl) return " text-2xl";
  else return;
}

function checkCustomFontSize(props: any): string | void {
  if (props.fontSize) return "text-[" + props.fontSize + "px]";
  else return;
}

function checkFontWeight(props: any): string | void {
  if (props.thin) return "font-thin";
  else if (props.extraLight) return "font-extraLight";
  else if (props.light) return "font-light";
  else if (props.normal) return "font-normal";
  else if (props.medium) return "font-medium";
  else if (props.semiBold) return "font-semibold";
  else if (props.bold) return "font-bold";
  else if (props.extraBold) return "font-extrabold";
  else return;
}

function checkItalic(props: any): string | void {
  if (props.italic) return " italic";
  else return;
}

function checkColor(props: any): string {
  if (props.primary) return "text-primary";
  else if (props.secondary) return "text-secondary";
  else if (props.warning) return "text-warning";
  else if (props.danger) return "text-danger";
  else if (props.info) return "text-info";
  else if (props.success) return "text-success";
  else if (props.bright) return "text-bright";
  else if (props.disabled) return "text-disabled";
  else return "text-black";
}

function checkBackgroundColor(props: any): string | void {
  if (props.primary) return "bg-primary";
  else if (props.secondary) return "bg-secondary";
  else if (props.warning) return "bg-warning";
  else if (props.danger) return "bg-danger";
  else if (props.info) return "bg-info";
  else if (props.success) return "bg-success";
  else if (props.bright) return "bg-bright";
  else if (props.disabled) return "bg-disabled";
  else return;
}

function checkSpacing(props: any): string | void {
  if (props.xs) return " px-1 py-0.5";
  else if (props.sm) return " px-2 py-1";
  else if (props.md) return " px-3 py-1.5";
  else if (props.lg) return " px-4 py-2";
  else if (props.xl) return " px-5 py-2.5";
  else if (props.xxl) return " px-6 py-3";
  else return;
}

function checkBorderRadius(props: any): string | void {
  if (props.rounded) return "rounded";
  else return;
}

function checkTypographyProps(props: any): any {
  const fontSize = checkFontSize(props);
  const fontWeight = checkFontWeight(props);
  const fontItalic = checkItalic(props);
  const fontCustomSize = checkCustomFontSize(props);
  const fontColor = checkColor(props);
  const classes = [
    fontSize,
    fontWeight,
    fontItalic,
    fontCustomSize,
    fontColor,
  ].join(" ");
  return classes;
}
function checkButtonProps(props: any): any {
  const bgColor = checkBackgroundColor(props);
  const fontSize = checkFontSize(props);
  const fontWeight = checkFontWeight(props);
  const fontItalic = checkItalic(props);
  const fontCustomSize = checkCustomFontSize(props);
  const btnSpacing = checkSpacing(props);
  const btnBorderRadius = checkBorderRadius(props);
  const classes = [
    bgColor,
    fontSize,
    fontWeight,
    fontItalic,
    fontCustomSize,
    btnSpacing,
    btnBorderRadius,
  ].join(" ");
  return classes;
}
export { checkTypographyProps, checkButtonProps };
