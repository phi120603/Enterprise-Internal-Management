// components/ToastProvider.tsx
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { APP_CONFIG } from "@/data/config/app.config";
import { useTheme } from "./ThemeProvider";

export function ToastProvider() {
  const { theme } = useTheme();
  const {
    autoCloseDurationMs,
    position,
    pauseOnHover,
    draggable,
    newestOnTop,
  } = APP_CONFIG.ui.toast;

  return (
    <ToastContainer
      position={position}
      autoClose={autoCloseDurationMs}
      pauseOnHover={pauseOnHover}
      draggable={draggable}
      newestOnTop={newestOnTop}
      theme={theme}
    />
  );
}
