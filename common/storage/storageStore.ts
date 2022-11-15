import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Storage } from "./_enums";

const name = "storage";

const storageSlice = createSlice({
  name,
  initialState: {},
  reducers: {
    rdxSetStorage(
      _,
      action: PayloadAction<{ type: Storage; key: string; value: string }>
    ) {
      switch (action.payload.type) {
        case Storage.LOCAL:
          localStorage.setItem(action.payload.key, action.payload.value);
          break;
        case Storage.SESSION:
          sessionStorage.setItem(action.payload.key, action.payload.value);
          break;
      }
    },
    rdxRemoveStorage(_, action: PayloadAction<{ type: Storage; key: string }>) {
      switch (action.payload.type) {
        case Storage.LOCAL:
          localStorage.removeItem(action.payload.key);
          break;
        case Storage.SESSION:
          sessionStorage.removeItem(action.payload.key);
          break;
      }
    },
  },
});

export const { rdxSetStorage, rdxRemoveStorage } = storageSlice.actions;

export default storageSlice.reducer;
