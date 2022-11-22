import {
  createAction,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { getModel, postModel } from "common/axios/crud";
import { RootState } from "redux/store";
import { IProductsState } from "./_interface";

export const fetchProducts = createAsyncThunk(
  "fetch/products",
  async (restUrl: string, { rejectWithValue }) => {
    try {
      const response = await getModel(restUrl);
      return response;
    } catch (e: any) {
      // return e?.response?.data;
      return rejectWithValue(e.response.data);
    }
  }
);

const initialProductsState: IProductsState = {
  products: undefined,
  message: null,
  status: "idle",
  success: false,
};
const productSlice = createSlice({
  name: "products",
  initialState: initialProductsState,
  reducers: {
    setProducts(state, action: PayloadAction<any>) {
      console.log("end: ", action.payload.data.products);

      state.products = action.payload.data.products;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "idle";
        state.success = true;
        state.products = action.payload.products;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.success = false;
      });
  },
});

export const selectProductStore = (state: RootState) => state.products;
export const { setProducts } = productSlice.actions;
export default productSlice.reducer;
