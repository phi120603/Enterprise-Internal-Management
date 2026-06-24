import { MESSAGES } from "@/data/constants/messages";
import { SystemStatusPage } from "../status-page/SystemStatusPage";

export function NotFoundPage() {
  return (
    <SystemStatusPage
      statusLabel="404"
      heading={MESSAGES.system.notFound.heading}
      description={MESSAGES.system.notFound.description}
    />
  );
}
