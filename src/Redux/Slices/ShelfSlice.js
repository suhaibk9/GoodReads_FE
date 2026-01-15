import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "@/configs/axiosInstance";
import toast from "react-hot-toast";
export const getAllShelves = createAsyncThunk("shelf/allShelves", async () => {
  try {
    const res = await axiosInstance.get("bookshelves", {
      headers: {
        "x-access-token": localStorage.getItem("book_token"),
      },
    });
    return res;
  } catch (err) {
    toast.error(err.response.data.err);
  }
});

export const removeBookFromShelf = createAsyncThunk(
  "shelf/removeBook",
  async ({ shelfId, bookId }) => {
    try {
      const res = await axiosInstance.delete(
        `bookshelves/${shelfId}/remove/${bookId}`,
        {
          headers: {
            "x-access-token": localStorage.getItem("book_token"),
          },
        }
      );
      toast.success("Book removed from shelf!");
      return res;
    } catch (err) {
      toast.error(err.response?.data?.err || "Failed to remove book");
    }
  }
);

export const addBookToShelf = createAsyncThunk(
  "shelf/addBook",
  async ({ bookId, shelfName }) => {
    try {
      const res = await axiosInstance.patch(
        `bookshelves/${shelfName}/add/${bookId}`,
        {},
        {
          headers: {
            "x-access-token": localStorage.getItem("book_token"),
          },
        }
      );
      toast.success("Book added to shelf!");
      return res;
    } catch (err) {
      toast.error(err.response?.data?.err || "Failed to add book");
    }
  }
);

export const createShelf = createAsyncThunk(
  "shelf/createShelf",
  async ({ name }) => {
    try {
      const res = await axiosInstance.post(
        "bookshelves",
        { name },
        {
          headers: {
            "x-access-token": localStorage.getItem("book_token"),
          },
        }
      );
      toast.success("Bookshelf created successfully!");
      return res;
    } catch (err) {
      toast.error(err.response?.data?.err || "Failed to create shelf");
    }
  }
);
const shelfSlice = createSlice({
  name: "shelf",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAllShelves.fulfilled, (state, action) => {
      return action?.payload?.data?.data || [];
    });
  },
});
export default shelfSlice.reducer;
