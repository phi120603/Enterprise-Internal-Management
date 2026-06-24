import { ErrorState } from "./error-state";
import { LOADING_MODE, LoadingState, type LoadingMode } from "./loading-state";
import { DataNotFoundState } from "./data-not-found-state";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type DataStateProps = {
  loading?: boolean;
  loadingMode?: LoadingMode;
  error?: boolean;
  errorMessage?: string;
  isEmpty?: boolean;
  emptyMessage?: string;
  children: React.ReactNode;
};

export function DataState({
  loading,
  loadingMode = LOADING_MODE.appArea,
  error,
  errorMessage,
  isEmpty,
  emptyMessage,
  children,
}: DataStateProps) {
  if (loading) return <LoadingState mode={loadingMode} />;
  if (error)
    return (
      <ErrorState
        message={
          errorMessage ?? translateKey(LOCALE_KEYS.common.unexpectedError)
        }
      />
    );
  if (isEmpty) return <DataNotFoundState message={emptyMessage} />;

  return <>{children}</>;
}
