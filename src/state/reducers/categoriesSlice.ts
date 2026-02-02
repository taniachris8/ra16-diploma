import { createSlice } from "@reduxjs/toolkit";
import type { CategoryType } from "../../types";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CategoriesState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: CategoryType[];
  categoryId: number | null;
  error: string | null;
}

const initialState: CategoriesState = {
  status: "idle",
  data: [],
  categoryId: null,
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    setChosenCategoryId: (state, action: PayloadAction<number | null>) => {
      state.categoryId = action.payload;
    },
    getCategoriesRequired: (state) => {
      state.status = "loading";
      state.error = null;
      state.categoryId = null;
    },
    getCategoriesSuccess: (state, action: PayloadAction<CategoryType[]>) => {
      state.data = action.payload;
      state.status = "succeeded";
      state.error = null;
    },
    getCategoriesFailure: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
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
