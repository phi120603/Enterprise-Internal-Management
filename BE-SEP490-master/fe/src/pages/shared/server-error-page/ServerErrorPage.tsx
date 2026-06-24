import { MESSAGES } from "@/data/constants/messages";
import { SystemStatusPage } from "../status-page/SystemStatusPage";

export function ServerErrorPage() {
  return (
    <SystemStatusPage
      statusLabel="500"
      heading={MESSAGES.system.serverError.heading}
      description={MESSAGES.system.serverError.description}
    />
  );
}
