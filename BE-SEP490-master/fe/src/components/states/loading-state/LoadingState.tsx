import { Spinner } from "../../composite/feedback/spinner/Spinner";
import styles from "./LoadingState.module.css";
import clsx from "clsx";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

export const LOADING_MODE = {
  appArea: "appArea",
  compact: "compact",
  fullScreen: "fullScreen",
} as const;

export type LoadingMode = (typeof LOADING_MODE)[keyof typeof LOADING_MODE];

type LoadingStateProps = {
  mode?: LoadingMode;
};

export function LoadingState({
  mode = LOADING_MODE.appArea,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={translateKey(LOCALE_KEYS.common.loadingAria)}
      className={clsx(styles.loadingState, styles[mode])}
    >
      <Spinner size="4rem" thickness={4} />
    </div>
  );
}
