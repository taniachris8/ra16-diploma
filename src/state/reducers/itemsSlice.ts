import { createSlice } from "@reduxjs/toolkit";
import type { ItemType } from "../../types";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ItemsState {
  status: "idle" | "loading" | "succeeded" | "failed";
  data: ItemType[];
  offset: number;
  searchTerm: string;
  isSearchActive: boolean;
  error: string | null;
}

const initialState: ItemsState = {
  status: "idle",
  data: [],
  offset: 0,
  searchTerm: "",
  isSearchActive: false,
  error: null,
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
      state.error = null;
    },
    clearSearch: (state) => {
      state.searchTerm = "";
      state.isSearchActive = false;
      state.status = "idle";
      state.data = [];
      state.offset = 0;
      state.error = null;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    getItemsRequired: (state) => {
      state.status = "loading";
      state.data = [];
      state.offset = 0;
      state.error = null;
    },
    getItemsLoadMore: (state) => {
      state.status = "loading";
      state.error = null;
    },
    getItemsSuccess: (state, action: PayloadAction<ItemType[]>) => {
      state.data = [...state.data, ...action.payload];
      state.offset += action.payload.length;
      state.status = "succeeded";
      state.error = null;
    },
    getItemsFailure: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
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
