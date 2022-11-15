import { IUi } from "../ui/_interfaces";
import uiStore from "../ui/uiStore";
import cookieStore from "common/cookie/cookieStore";
import storageStore from "common/storage/storageStore";
export interface ILoadingState {
  isLoading: boolean;
  errorMessage?: string;
}
export interface ICommonsStore {
  loading: ILoadingState;
  ui: IUi;
}

const commonStore = {
  ui: uiStore,
  cookies: cookieStore,
  storage: storageStore,
};
export default commonStore;
