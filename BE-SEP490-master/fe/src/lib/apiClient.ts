import { APP_CONFIG } from "@/data/config/app.config";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import axios, { type AxiosRequestConfig, type AxiosError } from "axios";

export type ApiResponse<T> = {
  data: T;
  message: string;
  status: number;
};

export type ApiResult<T> = {
  data: T;
  message: string;
  code: string;
  status: number;
};

export type ApiRequestConfig = AxiosRequestConfig & {
  skipGlobalForbiddenHandling?: boolean;
};

export function withGlobalForbiddenHandling(
  config?: ApiRequestConfig,
): ApiRequestConfig {
  return {
    ...(config ?? {}),
    skipGlobalForbiddenHandling: false,
  };
}

export function withoutGlobalForbiddenHandling(
  config?: ApiRequestConfig,
): ApiRequestConfig {
  return {
    ...(config ?? {}),
    skipGlobalForbiddenHandling: true,
  };
}

const instance = axios.create({
  baseURL: APP_CONFIG.api.baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor management to prevent duplicates in development (HMR)
let unauthorizedHandler: (() => void) | null = null;
let forbiddenHandler: ((message?: string) => void) | null = null;
let getAccessTokenHandler: (() => string | null) | null = null;

// Setup interceptors to attach token and handle unauthorized globally
let requestInterceptorId: number | null = null;
let responseInterceptorId: number | null = null;

const DEFAULT_SKIP_GLOBAL_FORBIDDEN_HANDLING =
  !APP_CONFIG.features.enableGlobalForbiddenHandling;

function shouldSkipGlobalForbiddenHandling(config?: AxiosRequestConfig) {
  const requestConfig = config as ApiRequestConfig | undefined;

  return (
    requestConfig?.skipGlobalForbiddenHandling ??
    DEFAULT_SKIP_GLOBAL_FORBIDDEN_HANDLING
  );
}

function matchesRoute(url: string | undefined, route: string) {
  if (!url) {
    return false;
  }

  return url === route || url.endsWith(route);
}

function isPublicAuthRequest(url?: string) {
  return (
    matchesRoute(url, API_ROUTES.auth.login) ||
    matchesRoute(url, API_ROUTES.auth.forgotPassword)
  );
}

function hasAuthorizationHeader(config?: AxiosRequestConfig) {
  const headers = config?.headers as
    | {
        Authorization?: unknown;
        authorization?: unknown;
        get?: (name: string) => unknown;
      }
    | undefined;

  if (!headers) {
    return false;
  }

  const authorizationHeader =
    headers.get?.("Authorization") ??
    headers.get?.("authorization") ??
    headers.Authorization ??
    headers.authorization;

  return (
    typeof authorizationHeader === "string" &&
    authorizationHeader.trim().length > 0
  );
}

function shouldHandleGlobalUnauthorized(config?: AxiosRequestConfig) {
  if (isPublicAuthRequest(config?.url)) {
    return false;
  }

  return hasAuthorizationHeader(config);
}

// Call this function once during app initialization (e.g., in App.tsx) to set up interceptors
export function setupApiInterceptors(options: {
  onUnauthorized?: () => void;
  getAccessToken?: () => string | null;
}) {
  unauthorizedHandler = options.onUnauthorized ?? null;
  getAccessTokenHandler = options.getAccessToken ?? null;

  // Prevent duplicate interceptors (important in dev / HMR)
  if (requestInterceptorId !== null) {
    instance.interceptors.request.eject(requestInterceptorId);
  }

  if (responseInterceptorId !== null) {
    instance.interceptors.response.eject(responseInterceptorId);
  }

  // Attach token to every request
  requestInterceptorId = instance.interceptors.request.use((config) => {
    const token = getAccessTokenHandler?.();

    if (token && !isPublicAuthRequest(config.url)) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // Handle unauthorized globally
  responseInterceptorId = instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (
        error.response?.status === 401 &&
        shouldHandleGlobalUnauthorized(error.config)
      ) {
        unauthorizedHandler?.();
      }

      if (
        error.response?.status === 403 &&
        !shouldSkipGlobalForbiddenHandling(error.config)
      ) {
        forbiddenHandler?.(extractErrorMessage(error));
      }

      return Promise.reject(error);
    },
  );
}

export function setApiForbiddenHandler(
  handler: ((message?: string) => void) | null,
) {
  forbiddenHandler = handler;
}

function extractErrorMessage(error: AxiosError) {
  const responseData = error.response?.data;

  if (!responseData || typeof responseData !== "object") {
    return undefined;
  }

  const message = (responseData as { message?: unknown }).message;

  return typeof message === "string" && message.trim() ? message : undefined;
}

function normalizeResponse<T>(axiosRes: any): ApiResult<T> {
  const payload = axiosRes.data;

  return {
    data: payload?.data ?? payload,
    message: payload?.message ?? "",
    code: payload?.code ?? "",
    status: payload?.status ?? axiosRes.status,
  };
}

// Basic API client methods that return response data directly
export const apiClient = {
  async get<T>(url: string, config?: ApiRequestConfig): Promise<ApiResult<T>> {
    const res = await instance.get<ApiResponse<T>>(url, config);

    return normalizeResponse<T>(res);
  },

  async post<T>(
    url: string,
    body?: unknown,
    config?: ApiRequestConfig,
  ): Promise<ApiResult<T>> {
    const res = await instance.post(url, body, config);
    return normalizeResponse<T>(res);
  },

  async put<T>(
    url: string,
    body?: unknown,
    config?: ApiRequestConfig,
  ): Promise<ApiResult<T>> {
    const res = await instance.put<ApiResponse<T>>(url, body, config);

    return normalizeResponse<T>(res);
  },

  async delete<T>(
    url: string,
    config?: ApiRequestConfig,
  ): Promise<ApiResult<T>> {
    const res = await instance.delete(url, config);
    return normalizeResponse<T>(res);
  },
};
