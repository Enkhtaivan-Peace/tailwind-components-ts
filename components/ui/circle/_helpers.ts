import { checkBackgroundColor } from "../_uiHelpers";

export function checkCircleProps(props: any): string {
  const bg = checkBackgroundColor(props);
  const classes = [bg].join(" ");
  return classes;
}
