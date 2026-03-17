import { Platform } from 'react-native';
import Constants from 'expo-constants';

/**
 * Dynamically determines the local IP address of the machine running the Metro bundler.
 * This makes the project "plug-and-play" for any developer on any laptop, 
 * as it automatically points to their own machine's IP.
 */
const getLocalhost = () => {
    // Falls back to localhost if hostUri is not available
    const hostUri = Constants.expoConfig?.hostUri;
    if (!hostUri) return 'localhost';
    
    // Extracts the IP address from the hostUri (e.g., "192.168.1.1:8081" -> "192.168.1.1")
    return hostUri.split(':').shift() || 'localhost';
};

const localhost = getLocalhost();

export const API_URL = `http://${localhost}:8000/api`;

export const API_ENDPOINTS = {
  SIGNUP: `${API_URL}/auth/signup`,
  LOGIN: `${API_URL}/auth/login`,
  VERIFY_OTP: `${API_URL}/auth/verify-otp`,
  FORGOT_PASSWORD: `${API_URL}/auth/forgot-password`,
  RESET_PASSWORD: `${API_URL}/auth/reset-password`,
  ME: `${API_URL}/auth/me`,
};
