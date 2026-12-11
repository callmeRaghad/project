import { configureStore } from "@reduxjs/toolkit";
import vinylReducer from "../Feature/ProductSlice";
import usersReducer from "../Feature/UserSlice";
import OrderSlice from "../Feature/OrderSlice";

export const store = configureStore({
  reducer: {
    vinyls: vinylReducer,
    users: usersReducer,
    orders: OrderSlice,
  },
});