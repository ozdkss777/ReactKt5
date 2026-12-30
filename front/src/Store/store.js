import { configureStore } from "@reduxjs/toolkit";
import ProductsSlice from "../Features/ProductSlice";
export const store = configureStore({
    reducer:{
        products: ProductsSlice.reducer,
        }
})