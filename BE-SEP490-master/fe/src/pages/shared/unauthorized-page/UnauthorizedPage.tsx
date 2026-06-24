import { useLocation } from "react-router-dom";
import { MESSAGES } from "@/data/constants/messages";
import { SystemStatusPage } from "../status-page/SystemStatusPage";

export function UnauthorizedPage() {
  const location = useLocation();
  const message =
    (location.state as { message?: string } | null)?.message ??
    MESSAGES.system.unauthorized.description;

  return (
    <SystemStatusPage
      statusLabel="401"
      heading={MESSAGES.system.unauthorized.heading}
      description={message}
    />
  );
}
