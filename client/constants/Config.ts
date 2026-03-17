export const API_URL = "http://localhost:8000/api";

export const API_ENDPOINTS = {
  SIGNUP: `${API_URL}/auth/signup`,
  LOGIN: `${API_URL}/auth/login`,
  VERIFY_OTP: `${API_URL}/auth/verify-otp`,
  FORGOT_PASSWORD: `${API_URL}/auth/forgot-password`,
  RESET_PASSWORD: `${API_URL}/auth/reset-password`,
};
