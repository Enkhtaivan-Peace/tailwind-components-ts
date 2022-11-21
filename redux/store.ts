import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import uiStore from "common/ui/uiStore";
import cookieStore from "common/cookie/cookieStore";
import storageStore from "common/storage/storageStore";
import counterReducer from "./counter/counterSlice";
import sidebarReducer from "./sidebar/sidebarSlice";
import authReducer from "./auth/authSlice";
import productReducer from "./products/productSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    sidebar: sidebarReducer,
    ui: uiStore,
    cookies: cookieStore,
    storage: storageStore,
    counter: counterReducer,
    products: productReducer,
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
