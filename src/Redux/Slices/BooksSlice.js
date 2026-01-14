import axiosInstance from "@/configs/axiosInstance";
import toast from "react-hot-toast";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
export const allBooks = createAsyncThunk("books/getBooks", async () => {
  try {
    const res = await axiosInstance.get("/books");
    return res;
  } catch (err) {
    toast.error(err.response.data.err);
  }
});
const BooksSlice = createSlice({
  name: "books",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(allBooks.fulfilled, (state, action) => {
      if (action?.payload?.data?.data) {
        state = action.payload.data.data;
        return state;
      }
    });
  },
});
export default BooksSlice.reducer;
