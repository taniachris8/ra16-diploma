import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../../types";

interface CartState {
  data: CartItem[];
}

const initialState: CartState = {
  data: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.data.find(
        (item) =>
          item.id === action.payload.id &&
          item.selectedSize === action.payload.selectedSize,
      );

      if (existingItem) {
        existingItem.count += action.payload.count;
      } else {
        state.data.push(action.payload);
      }
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ id: number; selectedSize: string }>,
    ) => {
      state.data = state.data.filter(
        (item) =>
          item.id !== action.payload.id &&
          item.selectedSize !== action.payload.selectedSize,
      );
    },
    clearCart: (state) => {
      state.data = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
