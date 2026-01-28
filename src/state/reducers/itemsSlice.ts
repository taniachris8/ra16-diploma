import { createSlice } from "@reduxjs/toolkit";
import type { ItemType } from "../../itemsTypes";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ItemsState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: ItemType[];
  offset: number;
}

const initialState: ItemsState = {
  status: "idle",
  data: [],
  offset: 0,
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    getItemsListRequired: (state) => {
      state.status = "loading";
      state.data = [];
      state.offset = 0;
    },
    getItemsListLoadMore: (state) => {
      state.status = "loading";
    },
    getItemsListSuccess: (state, action: PayloadAction<ItemType[]>) => {
      state.data = [...state.data, ...action.payload];
      state.offset += action.payload.length;
      state.status = "succeeded";
    },
    getItemsListFailure: (state) => {
      state.status = "failed";
    },
    getItemsByCategoryRequired: (state) => {
      state.status = "loading";
      state.data = [];
      state.offset = 0;
    },
    getItemsByCategoryLoadMore: (state) => {
      state.status = "loading";
    },
    getItemsByCategorySuccess: (state, action: PayloadAction<ItemType[]>) => {
      state.data = [...state.data, ...action.payload];
      state.offset += action.payload.length;
      state.status = "succeeded";
    },
    getItemsByCategoryFailure: (state) => {
      state.status = "failed";
    },
  },
});

export const {
  getItemsListRequired,
  getItemsListLoadMore,
  getItemsListSuccess,
  getItemsListFailure,
  getItemsByCategoryRequired,
  getItemsByCategoryLoadMore,
  getItemsByCategorySuccess,
  getItemsByCategoryFailure,
} = itemsSlice.actions;

export default itemsSlice.reducer;
