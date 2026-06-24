import { type ApiError } from "@/types";
import axios, { type AxiosError } from "axios";

function extractBackendCode(data: unknown): string | undefined {
  if (!data || typeof data !== "object") {
    return undefined;
  }

  const d = data as Record<string, unknown>;
  const code = d.code;
  if (typeof code === "string" && code.trim()) {
    return code;
  }

  return undefined;
}

function extractBackendMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object") {
    return undefined;
  }

  const d = data as Record<string, unknown>;
  const msg = d.message;
  if (typeof msg === "string" && msg.trim()) {
    return msg;
  }

  const err = d.error;
  if (typeof err === "string" && err.trim()) {
    return err;
  }

  return undefined;
}

export function isApiError(err: unknown): err is ApiError {
  return typeof err === "object" && err !== null && "status" in err;
}

/**
 * Chuẩn hóa lỗi từ Axios (status nằm ở response, message thường ở response.data).
 */
export function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const ax = err as AxiosError<Record<string, unknown>>;
    const status = ax.response?.status;
    const fromBodyMessage = extractBackendMessage(ax.response?.data);
    const fromBodyCode = extractBackendCode(ax.response?.data);
    const genericAxios =
      typeof ax.message === "string" &&
      /^Request failed with status code \d+$/.test(ax.message);

    return {
      status,
      code: fromBodyCode ?? ax.code,
      message: fromBodyMessage ?? (genericAxios ? undefined : ax.message),
    };
  }

  if (typeof err === "object" && err !== null) {
    const e = err as Partial<ApiError>;

    return {
      status: e.status,
      code: e.code,
      message: e.message,
    };
  }

  return {};
}
