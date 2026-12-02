import axios from "axios";

const FALLBACK_API_BASE_URL = "http://localhost:8000";

export const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || FALLBACK_API_BASE_URL;

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
  withCredentials: true,
});

// Clear browser-visible auth cookies on expired sessions
function clearAuthCookies(): void {
  if (typeof document === "undefined") return;
  document.cookie =
    "logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax";
  document.cookie =
    "token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; SameSite=Lax";
}

let isRedirectingOn401 = false;

// Handle expired/invalid sessions without altering request or response shapes
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      typeof window !== "undefined"
    ) {
      clearAuthCookies();

      const { pathname, search } = window.location;
      const isAuthRoute =
        pathname === "/login" ||
        pathname.startsWith("/login/") ||
        pathname === "/signup" ||
        pathname.startsWith("/signup/");

      if (!isAuthRoute && !isRedirectingOn401) {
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

    return Promise.reject(error);
  }
);

export const isAxiosError = axios.isAxiosError;
