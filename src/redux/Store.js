import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./slices/UserSlice";
import productReducer from "./slices/ProductSlice";
import authReducer from "./slices/authSlice";

const store = configureStore({
  reducer: {
    users: userReducer,
    products: productReducer,
    auth: authReducer,
  },
});

export default store;