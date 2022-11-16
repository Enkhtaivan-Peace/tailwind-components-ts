export function checkGridProps(props: any): string {
  const { children, gap } = props;
  const baseClasses = `customGrid  `;
  const classes = [baseClasses].join(" ");
  return classes;
}
