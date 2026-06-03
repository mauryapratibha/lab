// src/Redux/Store.js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";
import cartSliderReducer from "./cartSliderSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    cartSlider: cartSliderReducer, // 👈 ADD THIS
  },
});