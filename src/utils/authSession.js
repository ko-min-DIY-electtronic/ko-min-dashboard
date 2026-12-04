import { jwtDecode } from "jwt-decode";
import { setAuthToken } from "../axios";

const TOKEN_KEY = "ko-min-token";
const USER_KEY = "ko-min-user";

export const getAuthToken = () => sessionStorage.getItem(TOKEN_KEY);

export const getCurrentAdmin = () => {
  try {
    const rawUser = sessionStorage.getItem(USER_KEY);
    if (rawUser) {
      return JSON.parse(rawUser);
    }
  } catch {
    // Ignore malformed stored user JSON and fall back to decoding the JWT
  }

  const token = getAuthToken();
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return {
      name: decoded?.name || "Admin",
      role: decoded?.role || "",
    };
  } catch {
    return null;
  }
};

export const setAdminSession = (token, admin) => {
  setAuthToken(token);
  sessionStorage.setItem(TOKEN_KEY, token);
  if (admin) {
    sessionStorage.setItem(USER_KEY, JSON.stringify(admin));
  }
};

export const clearAdminSession = () => {
  setAuthToken(null);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
  localStorage.removeItem("uedc-user");
  localStorage.removeItem("uedc-token");
};
