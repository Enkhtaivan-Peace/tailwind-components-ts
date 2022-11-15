import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { stat } from "fs";
import { IUi, IUIaction, UiType } from "./_interfaces";

// тухайн талбарын утга өөрчлөгдөхөд тухайн redux store - ийнх нь утгыг update / set / хийнэ.
function stateChange(state: IUi, data: IUIaction) {
  switch (data.type) {
    case UiType.INPUT_TEXT:
      state.inputText[data.key] = data.value as string;
      break;
    case UiType.RADIO_BOX:
      state.radioBox[data.key] = data.value as string | number;
      break;
    case UiType.SELECT_BOX:
      state.selectBox[data.key] = data.value as string | number | undefined;
      break;
    case UiType.BUTTON:
      state.button[data.key] = data.value as boolean;
      break;
    case UiType.TEXTAREA:
      state.textarea[data.key] = data.value as string;
      break;
    case UiType.CHECK_BOX:
      {
        if (!state.checkBox[data.key]) {
          state.checkBox[data.key] = undefined;
        }
        const k = data.value as { key: string; value: boolean | string };
        // state.checkBox[data.key][k.key] = k.value;
        state.checkBox[data.key] = data.value as boolean | string;
      }
      break;
    case UiType.VALID:
      state.valid[data.key] = {
        display: data.display as boolean,
        value: data.value as boolean,
      };
      if (data.valid) {
        state.validP[data.key] = data.valid;
      }
      break;
    default:
      console.log("is not type check: ", data.type);
      break;
  }
}

function stateRemove(state: IUi, action: IUIaction) {
  switch (action.type) {
    case UiType.INPUT_TEXT:
      delete state.inputText[action.key];
      break;
    case UiType.RADIO_BOX:
      delete state.radioBox[action.key];
      break;
    case UiType.SELECT_BOX:
      delete state.selectBox[action.key];
      break;
    case UiType.BUTTON:
      delete state.button[action.key];
      break;
    case UiType.CHECK_BOX:
      delete state.checkBox[action.key];
      if (!state.checkBox[action.key]) {
        delete state.checkBox[action.key];
      }
      break;
    case UiType.TEXTAREA:
      delete state.textarea[action.key];
      break;
  }
}

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    inputText: {},
    radioBox: {},
    selectBox: {},
    checkBox: {},
    button: {},
    textarea: {},
  } as IUi,
  reducers: {
    rdxInitUi(state: IUi) {
      state.inputText = {};
      state.radioBox = {};
      state.selectBox = {};
      state.checkBox = {};
      state.button = {};
      state.valid = {};
      state.validP = {};
      state.textarea = {};
    },
    rdxSetUi(state: IUi, action: PayloadAction<IUIaction>) {
      console.log("setui: ", action.payload);
      stateChange(state, action.payload);
    },
    rdxTotalSetUi(state: IUi, action: PayloadAction<IUIaction[]>) {
      action.payload.forEach((item) => {
        stateChange(state, item);
      });
    },
    rdxRemoveUi(state: IUi, action: PayloadAction<IUIaction>) {
      stateRemove(state, action.payload);
    },
    rdxRemoveTotalUi(state: IUi, action: PayloadAction<IUIaction[]>) {
      action.payload.forEach((item) => {
        stateRemove(state, item);
      });
    },
  },
});

export const {
  rdxInitUi,
  rdxSetUi,
  rdxTotalSetUi,
  rdxRemoveUi,
  rdxRemoveTotalUi,
} = uiSlice.actions;
export default uiSlice.reducer;
