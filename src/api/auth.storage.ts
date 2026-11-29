import type { LoginResponse, User } from "../types/auth.types";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const AUTH_USER_KEY = "auth_user";

const isUser = (value: unknown): value is User => {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    (candidate.role === undefined ||
      candidate.role === "USER" ||
      candidate.role === "ADMIN")
  );
};

export const saveAuthSession = (response: LoginResponse): void => {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, response.access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, response.refresh);
  sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(response.user));
};

export const getAccessToken = (): string | null =>
  sessionStorage.getItem(ACCESS_TOKEN_KEY);

export const hasAuthTokens = (): boolean =>
  Boolean(getAccessToken() && sessionStorage.getItem(REFRESH_TOKEN_KEY));

export const getAuthUser = (): User | null => {
  const storedUser = sessionStorage.getItem(AUTH_USER_KEY);
  if (!storedUser) {
    return null;
  }

  try {
    const user: unknown = JSON.parse(storedUser);
    return isUser(user) ? user : null;
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      return null;
    }
    throw error;
  }
};

export const clearAuthSession = (): void => {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_USER_KEY);
};
