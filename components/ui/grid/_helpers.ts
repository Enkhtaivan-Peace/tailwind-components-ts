/**
 * @createdBy Phill Anderson 2022/11/15
 */
export function checkGridProps(props: any): string {
  const { children, gap } = props;
  const baseClasses = `customGrid  `;
  const classes = [baseClasses].join(" ");
  return classes;
}
