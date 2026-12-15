
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    orders: [],
    isLoading: false,
    isSuccess: false,
    isError: false
};

// Add Order
export const addOrder = createAsyncThunk(
    "orders/addOrder",
    async (orderData) => {
        const response = await axios.post(
            `${process.env.REACT_APP_API_URL}/placeOrder`,
            {
                customerName: orderData.customerName,
                email: orderData.email,
                location: orderData.location,
                products: orderData.products,
                total: orderData.total
            }
        );

        return response.data.order;
    }
);

// Get Orders
export const getOrders = createAsyncThunk(
    "orders/getOrders",
    async () => {
        const response = await axios.get(
            `${process.env.REACT_APP_API_URL}/getOrders`
        );

        return response.data.orders;
    }
);

// Update Order Status
export const updateOrder = createAsyncThunk(
    "orders/updateOrder",
    async ({ id, status }) => {
        const response = await axios.put(
            `${process.env.REACT_APP_API_URL}/updateOrder/${id}`,
            { status }
        );

        return response.data.order;
    }
);

// Delete Order
export const deleteOrder = createAsyncThunk(
    "orders/deleteOrder",
    async (id) => {
        await axios.delete(
            `${process.env.REACT_APP_API_URL}/deleteOrder/${id}`
        );

        return id;
    }
);

export const OrderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(addOrder.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })

            .addCase(addOrder.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.orders.push(action.payload);
            })

            .addCase(addOrder.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })

            .addCase(getOrders.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
            })

            .addCase(getOrders.fulfilled, (state, action) => {
                state.isLoading = false;
                state.orders = action.payload;
            })

            .addCase(getOrders.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })

            .addCase(updateOrder.fulfilled, (state, action) => {
                const index = state.orders.findIndex(
                    (order) => order._id === action.payload._id
                );

                if (index !== -1) {
                    state.orders[index] = action.payload;
                }
            })

            .addCase(deleteOrder.fulfilled, (state, action) => {
                state.orders = state.orders.filter(
                    (order) => order._id !== action.payload
                );
            });
    }
});

export default OrderSlice.reducer;