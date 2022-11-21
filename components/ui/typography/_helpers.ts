import {
  checkFontSize,
  checkFontWeight,
  checkItalic,
  checkCustomFontSize,
  checkColor,
} from "../_uiHelpers";

/**
 * @createdBy Phill Anderson 2022/11/15
 */
export function checkTypographyProps(props: any): any {
  const fontSize = checkFontSize(props);
  const fontWeight = checkFontWeight(props, true);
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
