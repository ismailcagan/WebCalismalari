import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const initialState = {
    products: [],
    selectedProduct: {},
    loading: false
}
// https://fakestoreapi.com/products
const BASE_URL = "https://fakestoreapi.com"
export const gettAllProducts = createAsyncThunk("getAllProducts", async () => {
    const response = await axios.get(`${BASE_URL}/products`)
    return response.data
})

export const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setSelectedProduct: (state, action) => {
            state.selectedProduct = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(gettAllProducts.pending, (state, action) => {
            state.loading = true

        })
        builder.addCase(gettAllProducts.fulfilled, (state, action) => {
            state.loading = false
            state.products = action.payload;
        })
    }
})

export const { setSelectedProduct } = productSlice.actions
export default productSlice.reducer