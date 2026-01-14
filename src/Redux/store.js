import { configureStore } from "@reduxjs/toolkit";
import authSlice from "@/Redux/Slices/AuthSlice";
const store = configureStore({
  reducer: {
    auth: authSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
  devTools: true,
});
export default store;
