import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

import axiosInstance from "@/configs/axiosInstance";
import { getErrorMessage } from "@/Helpers/getErrorMessage";

const submit = (url, messages) => async (data, { rejectWithValue }) => {
  const id = toast.loading(messages.loading);
  try {
    const res = await axiosInstance.post(url, data);
    if (!res.data?.success) throw { response: { ...res, status: 400 } };
    toast.success(messages.success, { id });
    return res.data.data;
  } catch (error) {
    toast.dismiss(id);
    return rejectWithValue(getErrorMessage(error, messages.error));
  }
};

export const signUp = createAsyncThunk(
  "auth/signUp",
  submit("signup", {
    loading: "Creating your account",
    success: "Account created. You can sign in now.",
    error: "Could not create the account. Check the details and try again.",
  })
);

export const signIn = createAsyncThunk(
  "auth/signIn",
  submit("signin", {
    loading: "Signing in",
    success: "Signed in",
    error: "Could not sign in. Check your email and password.",
  })
);

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: Boolean(localStorage.getItem("book_token")),
    userName: localStorage.getItem("book_username") || "",
  },
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.userName = "";
      ["isLoggedIn", "book_username", "book_token"].forEach((key) =>
        localStorage.removeItem(key)
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(signIn.fulfilled, (state, { payload }) => {
      state.isLoggedIn = true;
      state.userName = payload.username;
      localStorage.setItem("book_username", payload.username);
      localStorage.setItem("book_token", payload.token);
    });
  },
});

export const { logout } = AuthSlice.actions;
export default AuthSlice.reducer;
