import { createSlice } from "@reduxjs/toolkit";
import type { ItemsType } from "../../itemsTypes";

interface ItemsState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: ItemsType;
}

const initialState: ItemsState = {
  status: "idle",
  data: [],
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    getItemsListRequired: (state) => {
      state.status = "loading";
    },
    getItemsListSuccess: (state, action) => {
      state.data = action.payload;
      state.status = "succeeded";
    },
    getItemsListFailure: (state) => {
      state.status = "failed";
    },
  },
});

export const { getItemsListRequired, getItemsListSuccess, getItemsListFailure } =
  itemsSlice.actions;

export default itemsSlice.reducer;
