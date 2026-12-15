
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { vinylData } from '../vinylsData';
import axios from 'axios';

const initialState = {
    value: vinylData,
    databaseProducts: [],
    isLoading: false,
    isSuccess: false,
    isError: false,
    cart: []
};

// Add to Cart
export const addToCart = createAsyncThunk(
    'vinyls/addToCart',
    async ({ email, product, quantity }) => {
        const response = await axios.post(
            'http://localhost:3002/addToCart',
            {
                email: email,
                productId: product.id,
                title: product.title,
                price: product.price,
                images: product.images,
                quantity: Number(quantity)
            }
        );

        return response.data.cart;
    }
);

// Get Cart
export const getCart = createAsyncThunk(
    'vinyls/getCart',
    async (email) => {
        const response = await axios.get(
            `http://localhost:3002/getCart/${encodeURIComponent(email)}`
        );

        return response.data.cart;
    }
);

// Clear Database Cart
export const clearDatabaseCart = createAsyncThunk(
    'vinyls/clearDatabaseCart',
    async (email) => {
        const response = await axios.delete(
            `http://localhost:3002/clearCart/${encodeURIComponent(email)}`
        );

        return response.data;
    }
);

// Manage Product
export const newProduct = createAsyncThunk(
    'vinyls/manageProduct',
    async (vinylData) => {
        const response = await axios.post(
            'http://localhost:3002/manageProduct',
            {
                id: vinylData.id,
                title: vinylData.title,
                price: vinylData.price,
                images: vinylData.images,
                genre: vinylData.genre,
                format: vinylData.format,
                releaseDate: vinylData.releaseDate,
                limitedEdition: vinylData.limitedEdition
            }
        );

        return response.data.product;
    }
);

// Update Product
export const updateProduct = createAsyncThunk(
    'vinyls/updateProduct',
    async (vinylData) => {
        const response = await axios.put(
            `http://localhost:3002/updateProduct/${vinylData.id}`,
            {
                title: vinylData.title,
                price: vinylData.price,
                images: vinylData.images,
                genre: vinylData.genre,
                format: vinylData.format,
                releaseDate: vinylData.releaseDate,
                limitedEdition: vinylData.limitedEdition
            }
        );

        return response.data.product;
    }
);

// Delete Product
export const deleteProduct = createAsyncThunk(
    'vinyls/deleteProduct',
    async (id) => {
        await axios.delete(
            `http://localhost:3002/deleteProduct/${id}`
        );

        return id;
    }
);

// Get MongoDB Products
export const getProducts = createAsyncThunk(
    'vinyls/getProducts',
    async () => {
        const response = await axios.get('http://localhost:3002/getProducts');
        return response.data.products;
    }
);

export const ProductSlice = createSlice({
    name: 'vinyls',
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.value.push(action.payload);
        },

        clearCart: (state) => {
            state.cart = [];
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(newProduct.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })

            .addCase(newProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.databaseProducts.push(action.payload);
            })

            .addCase(newProduct.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })

            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.databaseProducts.findIndex(
                    (item) => String(item.id) === String(action.payload.id)
                );

                if (index !== -1) {
                    state.databaseProducts[index] = action.payload;
                }
            })

            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.databaseProducts = state.databaseProducts.filter(
                    (product) => String(product.id) !== String(action.payload)
                );
            })

            .addCase(getProducts.fulfilled, (state, action) => {
                state.databaseProducts = action.payload || [];
            })

            .addCase(addToCart.fulfilled, (state, action) => {
                state.cart = action.payload;
            })

            .addCase(getCart.fulfilled, (state, action) => {
                state.cart = action.payload;
            })

            .addCase(clearDatabaseCart.fulfilled, (state) => {
                state.cart = [];
            })
    }
});

export const {
    addProduct,
    clearCart
} = ProductSlice.actions;

export default ProductSlice.reducer;
