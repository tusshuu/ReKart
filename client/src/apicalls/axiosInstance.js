import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://rekart-r0d2.onrender.com",
  headers: {
    authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});