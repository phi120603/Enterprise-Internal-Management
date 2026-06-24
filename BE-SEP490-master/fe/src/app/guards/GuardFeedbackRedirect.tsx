import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useNavigationFeedback } from "../providers";
import { buildLocationPath } from "@/app/providers/navigation-feedback-provider";

type GuardFeedbackRedirectProps = {
  title: string;
  message: string;
  redirectTo?: string;
};

export function GuardFeedbackRedirect({
  title,
  message,
  redirectTo,
}: GuardFeedbackRedirectProps) {
  const location = useLocation();
  const { redirectWithModal } = useNavigationFeedback();
  const blockedPath = buildLocationPath(
    location.pathname,
    location.search,
    location.hash,
  );

  useEffect(() => {
    redirectWithModal({ blockedPath, redirectTo, title, message });
  }, [blockedPath, message, redirectTo, redirectWithModal, title]);

  return null;
}
