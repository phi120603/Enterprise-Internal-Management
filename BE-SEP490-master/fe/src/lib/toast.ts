import { toast } from "react-toastify";
import { type ReactNode } from "react";

export const Toast = {
  success: (content: ReactNode) => toast.success(content),
  error: (content: ReactNode) => toast.error(content),
  info: (content: ReactNode) => toast.info(content),
  warning: (content: ReactNode) => toast.warning(content),
};
