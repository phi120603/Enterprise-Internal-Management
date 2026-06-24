import { useState, useCallback } from "react";
import { AxiosError } from "axios";
import { type ApiError } from "@/types";

export function useAsync<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const execute = useCallback(async (promise: Promise<T>): Promise<T> => {
    try {
      setLoading(true);
      setError(null);

      const result = await promise;
      setData(result);
      return result;
    } catch (err) {
      let normalized: ApiError = {};

      if (err instanceof AxiosError) {
        normalized = {
          status: err.response?.status,
          code: err.response?.data?.error,
          message: err.response?.data?.message,
        };
      }

      setError(normalized);
      throw normalized; // IMPORTANT
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute };
}
