import { ICard } from "components/ui/card/_interface";

export interface IPost {
  img: string;
  title: string;
  author: string;
  authorImg: string;
}

export interface ICustomCard extends ICard {
  item?: IPost | any;
}
