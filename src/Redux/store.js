import { configureStore } from "@reduxjs/toolkit";
import authSlice from "@/Redux/Slices/AuthSlice";
import booksSlice from "Redux/Slices/BooksSlice";
const store = configureStore({
  reducer: {
    auth: authSlice,
    books: booksSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
  devTools: true,
});
export default store;
