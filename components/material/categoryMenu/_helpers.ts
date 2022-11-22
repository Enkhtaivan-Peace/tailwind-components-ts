import { ICatMenu } from "./_interface";

export function checkCatMenuProps(props: ICatMenu): string {
  const base =
    "flex py-2 sm:py-4 text-2xl capitalize whitespace-nowrap space-x-10 sm:space-x-20 overflow-x-scroll scrollbar-hide";
  const classes = [base].join(" ");
  return classes;
}

export function checkCatMenuLiClasses(): string {
  return "";
}
