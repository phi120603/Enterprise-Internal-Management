export const TOAST_POSITION = {
  topLeft: "top-left",
  topCenter: "top-center",
  topRight: "top-right",
  bottomLeft: "bottom-left",
  bottomCenter: "bottom-center",
  bottomRight: "bottom-right",
} as const;

export type ToastPosition =
  (typeof TOAST_POSITION)[keyof typeof TOAST_POSITION];

export const DEFAULT_TOAST_POSITION: ToastPosition = TOAST_POSITION.bottomRight;
