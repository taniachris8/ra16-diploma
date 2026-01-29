import { createSlice } from "@reduxjs/toolkit";
import type { ItemType } from "../../itemsTypes";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ItemsState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: ItemType[];
  offset: number;
  searchTerm: string;
  isSearchActive: boolean;
}

const initialState: ItemsState = {
  status: "idle",
  data: [],
  offset: 0,
  searchTerm: "",
  isSearchActive: false,
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    startSearch: (state) => {
      state.isSearchActive = true;
      state.status = "loading";
      state.data = [];
      state.offset = 0;
    },
    clearSearch: (state) => {
      state.searchTerm = "";
      state.isSearchActive = false;
      state.status = "idle";
      state.data = [];
      state.offset = 0;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    getItemsRequired: (state) => {
      state.status = "loading";
      state.data = [];
      state.offset = 0;
    },
    getItemsLoadMore: (state) => {
      state.status = "loading";
    },
    getItemsSuccess: (state, action: PayloadAction<ItemType[]>) => {
      state.data = [...state.data, ...action.payload];
      state.offset += action.payload.length;
      state.status = "succeeded";
    },
    getItemsFailure: (state) => {
      state.status = "failed";
    },
  },
});

export const {
  startSearch,
  clearSearch,
  setSearchTerm,
  getItemsRequired,
  getItemsLoadMore,
  getItemsSuccess,
  getItemsFailure,
} = itemsSlice.actions;

export default itemsSlice.reducer;
