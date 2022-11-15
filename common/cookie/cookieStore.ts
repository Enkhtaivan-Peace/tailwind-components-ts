import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookie from "js-cookie";
const name = "cookies";

const cookiesSlice = createSlice({
  name,
  initialState: {},
  reducers: {
    rdxSetCookie(
      _,
      action: PayloadAction<{ name: string; value: string; expire: string }>
    ) {
      const now = new Date().getTime();
      const max = new Date(action.payload.expire).getTime();
      const temp = Math.floor((max - now) / 1000);
      Cookie.set(action.payload.name, action.payload.value, { expires: temp });
    },
    rdxRemoveCookie(_, action: PayloadAction<string>) {
      // Cookie.remove(action.payload, { path: "" });
      document.cookie =
        action.payload + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    },
  },
});

export const { rdxSetCookie, rdxRemoveCookie } = cookiesSlice.actions;
export default cookiesSlice.reducer;
