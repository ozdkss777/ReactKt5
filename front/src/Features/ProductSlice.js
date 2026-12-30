import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
const API_URL = `${process.env.REACT_APP_SERVER}/api/cosmetics`

export const fetchProducts = createAsyncThunk("products/allproducts",
    async (_ , {rejectWithValue}) =>{
        try {
            const response = await fetch(`${API_URL}/getcosmetics`)
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || "Ошибка при получении данных")
            }

            return data 
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)


const ProductsSlice = createSlice({
    name:"products",
    initialState:{
       products: [],
       loading: false,
       error: null
    },
    reducers:{},
    extraReducers: (builder) =>{
        builder
            .addCase(fetchProducts.pending ,(state) =>{
                state.loading = true 
                state.error = null
            })
            .addCase(fetchProducts.fulfilled , (state , action) =>{
                state.loading = false
                state.products = action.payload
            })
            .addCase(fetchProducts.rejected , (state , action)=>{
                state.loading = false
                state.error = action.payload
            })

    }
})

export default ProductsSlice
