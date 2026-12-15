
import {configureStore} from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.ts";

// Створення глобального сховища Redux
export const store = configureStore({
    reducer: {
        cart: cartReducer
    }
});

// Тип глобального стану
export type RootState = ReturnType<typeof store.getState>;

// Тип для відправлення дій
export type AppDispatch = typeof store.dispatch;
