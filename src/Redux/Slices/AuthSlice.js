import axiosInstance from "@/configs/axiosInstance";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
export const signUp = createAsyncThunk("auth/signUp", async (data) => {
  try {
    const res = axiosInstance.post("signup", data);
    toast.promise(res, {
      loading: "Submitting Form",
      success: "SignUp Successful",
    });
    return await res;
  } catch (err) {
    toast.error("Cannot sign up");
  }
});
export const signIn = createAsyncThunk("auth/signIn", async (data) => {
  try {
    const res = axiosInstance.post("signin", data);
    toast.promise(res, {
      loading: "Signing In",
      success: "SignIn Successful",
    });
    return await res;
  } catch (err) {
    toast.error(err.response.data.err);
  }
});
const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: localStorage.getItem("isLoggedIn") || false,
    userName: localStorage.getItem("book_username") || "",
    token: localStorage.getItem("book_token") || "",
  },
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.userName = "";
      state.token = "";
      if (localStorage.getItem("isLoggedIn"))
        localStorage.removeItem("isLoggedIn");
      if (localStorage.getItem("book_username"))
        localStorage.removeItem("book_username");
      if (localStorage.getItem("book_token"))
        localStorage.removeItem("book_token");
    },
  },
  extraReducers: (builder) => {
    builder.addCase(signIn.fulfilled, (state, action) => {
      if (action?.payload?.data?.data) {
        state.isLoggedIn = !!action.payload.data.data;
        state.userName = action.payload.data.data.username;
        state.token = action.payload.data.data.token;
        localStorage.setItem("isLoggedIn", !!action.payload.data.data);
        localStorage.setItem(
          "book_username",
          action.payload.data.data.username
        );
        localStorage.setItem("book_token", action.payload.data.data.token);
      }
    });
  },
});
export const { logout } = AuthSlice.actions;
export default AuthSlice.reducer;
