import axios from "axios";

const FALLBACK_API_BASE_URL = "http://localhost:8000";

export const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || FALLBACK_API_BASE_URL;

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Utility to read cookies
function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}

// Utility to delete the stale auth cookie
function clearAuthCookie(): void {
  if (typeof document === "undefined") return;
  document.cookie = "token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax";
}

let isRedirectingOn401 = false;

// Add a request interceptor to add the auth token to headers
apiClient.interceptors.request.use(
  (config) => {
    const token = getCookie('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle expired/invalid sessions without altering request or response shapes
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      typeof window !== "undefined"
    ) {
      const { pathname, search } = window.location;
      const isAuthRoute =
        pathname === "/login" ||
        pathname.startsWith("/login/") ||
        pathname === "/signup" ||
        pathname.startsWith("/signup/");

      if (!isAuthRoute) {
        clearAuthCookie();
        if (!isRedirectingOn401) {
          isRedirectingOn401 = true;
          const loginUrl = new URL("/login", window.location.origin);
          const returnTarget = `${pathname}${search}`;
          if (returnTarget.startsWith("/") && !returnTarget.startsWith("//")) {
            loginUrl.searchParams.set("from", returnTarget);
          }
          loginUrl.searchParams.set("session", "expired");
          window.location.assign(loginUrl.toString());
        }
      }
    }

    return Promise.reject(error);
  }
);
