// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import cart from './CartSlice'
export const store = configureStore({
    reducer: {
        cartStore: cart
    }
});
