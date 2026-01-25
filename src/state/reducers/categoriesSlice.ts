import { createSlice } from "@reduxjs/toolkit";
import type { CategoriesType } from "../../itemsTypes";

interface ItemsState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: CategoriesType;
}

const initialState: ItemsState = {
  status: "idle",
  data: [],
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    getCategoriesListRequired: (state) => {
      state.status = "loading";
    },
    getCategoriesListSuccess: (state, action) => {
      state.data = action.payload;
      state.status = "succeeded";
    },
    getCategoriesListFailure: (state) => {
      state.status = "failed";
    },
  },
});

export const {
  getCategoriesListRequired,
  getCategoriesListSuccess,
  getCategoriesListFailure,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
