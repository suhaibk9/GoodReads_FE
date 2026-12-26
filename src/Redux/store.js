import { configureStore } from "@reduxjs/toolkit";
import booksSlice from "Redux/Slices/BooksSlice";
import shelfSlice from "Redux/Slices/ShelfSlice";

import authSlice from "@/Redux/Slices/AuthSlice";
const store = configureStore({
  reducer: {
    auth: authSlice,
    books: booksSlice,
    shelf: shelfSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
  devTools: true,
});
export default store;
