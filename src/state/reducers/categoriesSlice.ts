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
    getCategoriesRequired: (state) => {
      state.status = "loading";
    },
    getCategoriesSuccess: (state, action) => {
      state.data = action.payload;
      state.status = "succeeded";
    },
    getCategoriesFailure: (state) => {
      state.status = "failed";
    },
  },
});

export const {
  setChosenCategoryId,
  getCategoriesRequired,
  getCategoriesSuccess,
  getCategoriesFailure,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
