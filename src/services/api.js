import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/* ================= AUTH APIS ================= */

export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const forgotPasswordApi = (email) =>
  API.post("/auth/forgot-password", { email });

export const verifyOtpApi = (data) =>
  API.post("/auth/verify-otp", data);

export const resetPasswordApi = (data) =>
  API.post("/auth/reset-password", data);

export default API;
