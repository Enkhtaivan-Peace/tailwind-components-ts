/**
 * @createdBy Phill Anderson 2022/11/15
 */

import {
  checkFontSize,
  checkFontWeight,
  checkItalic,
  checkCustomFontSize,
  checkColor,
  checkBackgroundColor,
} from "../_uiHelpers";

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
export { checkButtonProps };
