
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { clearCart } from "./ProductSlice";

const initialState = {
    user: {},
    users: [],
    isLoading: false,
    isSuccess: false,
    isError: false
};

// Register
export const registerUser = createAsyncThunk(
    "users/registerUser",
    async (postUser) => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/registerUser`,
                {
                    email: postUser.email,
                    name: postUser.name,
                    password: postUser.password
                }
            );

            console.log(response);
            return response.data.user;

        } catch (error) {
            console.log(error);
            throw error;
        }
    }
);

// Login
export const loginUser = createAsyncThunk(
    "users/loginUser",
    async (loginData) => {
        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/login`,
                {
                    email: loginData.email,
                    password: loginData.password
                }
            );

            return response.data.user;

        } catch (error) {
            const errorMessage = "Invalid credentials";
            alert(errorMessage);
            throw new Error(errorMessage);
        }
    }
);

// Logout
export const logout = createAsyncThunk("/users/logout", async () => {
    await axios.post(`${process.env.REACT_APP_API_URL}/logout`);
});

// Get Customers
export const getUsers = createAsyncThunk(
    "users/getUsers",
    async () => {
        try {
            const response = await axios.get(
                `${process.env.REACT_APP_API_URL}/getUsers`
            );

            return response.data.users;

        } catch (error) {
            console.log(error);
            throw error;
        }
    }
);

// Update Customer
export const updateUserProfile = createAsyncThunk(
    "users/updateUserProfile",
    async (userData) => {
        try {
            const response = await axios.put(
                `${process.env.REACT_APP_API_URL}/updateUser/${userData.email}`,
                {
                    name: userData.name
                }
            );

            return response.data.user;

        } catch (error) {
            console.log(error);
            throw error;
        }
    }
);

const UserSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(registerUser.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.user = action.payload;
                state.isLoading = false;
                state.isSuccess = true;
            })
            .addCase(loginUser.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })
            .addCase(logout.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(logout.fulfilled, (state) => {
                state.user = {};
                state.isLoading = false;
                state.isSuccess = false;
            })
            .addCase(logout.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            })
            .addCase(getUsers.fulfilled, (state, action) => {
                state.users = action.payload;
            })

            .addCase(updateUserProfile.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.isLoading = false;

                const index = state.users.findIndex(
                    (user) => user._id === action.payload._id
                );

                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })
            .addCase(updateUserProfile.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
            });
    }
});

export const {} = UserSlice.actions;
export default UserSlice.reducer;