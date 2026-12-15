
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

// Інтерфейс товару
export interface IProduct {
    id: number;
    name: string;
    price: number;
}

// Товар у кошику з кількістю
interface ICartItem extends IProduct {
    quantity: number;
}

// Початковий стан кошика
const initialState: ICartItem[] = [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Додавання товару
        addProduct: (state, action: PayloadAction<IProduct>) => {
            const product = state.find(
                item => item.id === action.payload.id
            );

            if (product) {
                product.quantity++;
            }
            else {
                state.push({...action.payload, quantity: 1});
            }
        },

        // Збільшення кількості
        increaseQuantity: (state, action: PayloadAction<number>) => {
            const product = state.find(
                item => item.id === action.payload
            );

            if (product) {
                product.quantity++;
            }
        },

        // Зменшення кількості
        decreaseQuantity: (state, action: PayloadAction<number>) => {
            const product = state.find(
                item => item.id === action.payload
            );

            if (product && product.quantity > 1) {
                product.quantity--;
            }
        },

        // Видалення товару
        removeProduct: (state, action: PayloadAction<number>) => {
            return state.filter(
                item => item.id !== action.payload
            );
        }
    }
});

// Експортуємо дії
export const {
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeProduct
} = cartSlice.actions;

export default cartSlice.reducer;
