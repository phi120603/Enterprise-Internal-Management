import { type ReactNode, useEffect } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "@/lib";
import { APP_CONFIG } from "@/data/config/app.config";
import { GlobalModalProvider } from "./global-modal-provider";
import { ToastProvider } from "./ToastProvider";
import { LocaleProvider } from "./LocaleProvider";
import { Toast } from "@/lib/toast";
import { sessionStorage } from "@/utils/local-storage";
import { SESSION_STORAGE_KEYS } from "@/data/config/session-storage-keys";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  useEffect(() => {
    const pending = sessionStorage.get<{ type: string; message: string }>(SESSION_STORAGE_KEYS.pendingToast);
    if (!pending) return;
    // Small delay ensures ToastContainer event listeners are registered.
    // Move removeItem inside so StrictMode double-invoke doesn't eat the value.
    const id = setTimeout(() => {
      sessionStorage.remove(SESSION_STORAGE_KEYS.pendingToast);
      if (pending.type === "success") Toast.success(pending.message);
      else if (pending.type === "error") Toast.error(pending.message);
    }, 50);
    return () => clearTimeout(id);
  }, []);
  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
        <ThemeProvider>
          <GlobalModalProvider>
            {children}
            <ToastProvider />
          </GlobalModalProvider>
        </ThemeProvider>
      </LocaleProvider>

      {import.meta.env.DEV && APP_CONFIG.features.useReactQueryDevtools && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
