import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

import axiosInstance, { authHeaders } from "@/configs/axiosInstance";
import { getErrorMessage } from "@/Helpers/getErrorMessage";
import { logout } from "@/Redux/Slices/AuthSlice";

const handleError = (error, fallback, { dispatch, rejectWithValue }, silent) => {
  if (error.response?.status === 401) {
    toast.error("Your session has ended. Please sign in again.", {
      id: "session",
    });
    dispatch(logout());
    return rejectWithValue("Please sign in again.");
  }
  const message = getErrorMessage(error, fallback);
  if (!silent) toast.error(message);
  return rejectWithValue(message);
};

export const getAllShelves = createAsyncThunk(
  "shelf/allShelves",
  async (_, api) => {
    try {
      const res = await axiosInstance.get("bookshelves", authHeaders());
      return res.data.data || [];
    } catch (error) {
      return handleError(error, "Could not load your shelves.", api, true);
    }
  }
);

// Changes the shelves on the server, then reloads them.
const change = (type, request, success, failure) =>
  createAsyncThunk(type, async (args, api) => {
    try {
      await request(args);
    } catch (error) {
      return handleError(error, failure, api);
    }
    toast.success(success);
    await api.dispatch(getAllShelves());
    return true;
  });

export const addBookToShelf = change(
  "shelf/addBook",
  ({ bookId, shelfName }) =>
    axiosInstance.patch(
      `bookshelves/${encodeURIComponent(shelfName)}/add/${bookId}`,
      {},
      authHeaders()
    ),
  "Added to your shelf",
  "Could not add the book."
);

export const removeBookFromShelf = change(
  "shelf/removeBook",
  ({ shelfId, bookId }) =>
    axiosInstance.delete(
      `bookshelves/${shelfId}/remove/${bookId}`,
      authHeaders()
    ),
  "Removed from your shelf",
  "Could not remove the book."
);

export const createShelf = change(
  "shelf/createShelf",
  ({ name }) => axiosInstance.post("bookshelves", { name }, authHeaders()),
  "Shelf created",
  "Could not create the shelf."
);

const initialState = { items: [], status: "loading", error: "" };

const shelfSlice = createSlice({
  name: "shelf",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllShelves.pending, (state) => {
        if (state.items.length === 0) state.status = "loading";
      })
      .addCase(getAllShelves.fulfilled, (state, { payload }) => {
        state.items = payload;
        state.status = "ready";
      })
      .addCase(getAllShelves.rejected, (state, { payload }) => {
        if (state.items.length > 0) return;
        state.status = "error";
        state.error = payload;
      })
      // The next person to sign in must not see these shelves.
      .addCase(logout, () => initialState);
  },
});

export default shelfSlice.reducer;
