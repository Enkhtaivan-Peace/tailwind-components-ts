import { IGeneralState } from "../_reduxInterface";
export interface IProductsState extends IGeneralState {
  products: Array<any> | undefined;
}
