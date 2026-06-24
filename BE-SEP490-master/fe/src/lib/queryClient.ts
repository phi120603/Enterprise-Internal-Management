import { QueryClient } from "@tanstack/react-query";
import { QUERY_CONFIG } from "@/data/config/query/query.config";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_CONFIG.staleTimeMs,
      /** Giữ cache khi rời trang để quay lại không phải gọi API lại ngay (giảm cảm giác “load lâu”). */
      gcTime: QUERY_CONFIG.gcTimeMs,
      retry: QUERY_CONFIG.retry,
      refetchOnWindowFocus: QUERY_CONFIG.refetchOnWindowFocus,
    },
  },
});
