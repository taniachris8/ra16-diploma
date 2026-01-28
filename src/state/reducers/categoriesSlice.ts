import { createSlice } from "@reduxjs/toolkit";
import type { CategoryType } from "../../itemsTypes";

interface CategoriesState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: CategoryType[];
  categoryId: number;
}

const initialState: CategoriesState = {
  status: "idle",
  data: [],
  categoryId: 0,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    setChosenCategoryId: (state, action) => {
      state.categoryId = action.payload;
    },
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
  setChosenCategoryId,
  getCategoriesListRequired,
  getCategoriesListSuccess,
  getCategoriesListFailure,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
