import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const exists = state.items.find(i => i.id === action.payload.id);
      if (!exists) {
        state.items.push({ ...action.payload, quantity: 1 });
        state.totalQuantity += 1;
      }
    },

    incrementItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity++;
        state.totalQuantity++;
      }
    },

    decrementItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (!item) return;

      if (item.quantity > 1) {
        item.quantity--;
        state.totalQuantity--;
      } else {
        state.totalQuantity -= 1;
        state.items = state.items.filter(i => i.id !== action.payload);
      }
    },

    deleteItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (!item) return;

      state.totalQuantity -= item.quantity;
      state.items = state.items.filter(i => i.id !== action.payload);
    }
  },
});

export const { addToCart, incrementItem, decrementItem, deleteItem } = cartSlice.actions;

export default cartSlice.reducer;
