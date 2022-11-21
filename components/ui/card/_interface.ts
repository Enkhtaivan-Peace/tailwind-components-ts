import { IChildren } from "components/ui/_uiInterfaces";

export interface ICard extends IChildren {
  href?: string;
  isFirst?: boolean;
  colSpan?: number;
  rowSpan?: number;
  square?: boolean;
  bordered?: boolean;
}
