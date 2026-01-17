/**
 * Application constants
 */

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  USER: "user",
  THEME: "theme",
};

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile/:userId",
  ACTIVITY: "/activity",
  ONBOARDING_BIO: "/onboarding/bio",
  ONBOARDING_SKILLS: "/onboarding/skills",
  NOT_FOUND: "/404",
};

export const THEME = {
  LIGHT: "light",
  DARK: "dark",
};
