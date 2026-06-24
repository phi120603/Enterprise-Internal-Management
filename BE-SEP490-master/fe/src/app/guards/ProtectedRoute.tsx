import { useAuth } from "../providers/AuthProvider";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { LOADING_MODE, LoadingState } from "@/components/states/loading-state";
import { GuardFeedbackRedirect } from "./GuardFeedbackRedirect";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isInitializing, isLoggingOut } = useAuth();

  if (isInitializing) return null;

  if (!isAuthenticated) {
    if (isLoggingOut) {
      return <LoadingState mode={LOADING_MODE.fullScreen} />;
    }

    return (
      <GuardFeedbackRedirect
        redirectTo={ROUTES.login.path}
        title={MESSAGES.auth.loginRequiredTitle}
        message={MESSAGES.auth.loginRequired}
      />
    );
  }

  return children;
}
