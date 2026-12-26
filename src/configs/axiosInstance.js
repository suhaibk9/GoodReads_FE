import axios from "axios";

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_BASE_URL || "https://goodreads-be.onrender.com/api/v1",
  timeout: 90000,
});

export const authHeaders = () => ({
  headers: { "x-access-token": localStorage.getItem("book_token") },
});

export default axiosInstance;
