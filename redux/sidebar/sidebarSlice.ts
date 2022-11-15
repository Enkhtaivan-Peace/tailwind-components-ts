import { createAction, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "redux/store";
import { ISidebarState } from "./_interface";
const initialSidebarState: ISidebarState = {
  isSidebarOpen: false,
};
const sidebarSlice = createSlice({
  name: "sidebar",
  initialState: initialSidebarState,
  reducers: {
    toggleSidebar(state: ISidebarState, action: PayloadAction<any>) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
  },
  extraReducers: (builder) => {},
});

export const selectSidebarStore = (state: RootState) => state.sidebar;
export const { toggleSidebar } = sidebarSlice.actions;
export default sidebarSlice.reducer;
