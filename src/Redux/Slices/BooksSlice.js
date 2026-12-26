import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axiosInstance from "@/configs/axiosInstance";
import { getErrorMessage } from "@/Helpers/getErrorMessage";

export const allBooks = createAsyncThunk(
  "books/getBooks",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("/books");
      return res.data.data || [];
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Could not load books."));
    }
  }
);

const BooksSlice = createSlice({
  name: "books",
  initialState: { items: [], status: "loading", error: "" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(allBooks.pending, (state) => {
        // Keep books that are already on screen while they refresh.
        if (state.items.length === 0) state.status = "loading";
      })
      .addCase(allBooks.fulfilled, (state, { payload }) => {
        state.items = payload;
        state.status = "ready";
      })
      .addCase(allBooks.rejected, (state, { payload }) => {
        if (state.items.length > 0) return;
        state.status = "error";
        state.error = payload;
      });
  },
});

export default BooksSlice.reducer;
