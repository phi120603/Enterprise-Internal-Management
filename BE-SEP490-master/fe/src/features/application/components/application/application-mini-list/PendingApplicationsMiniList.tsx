import { useLatestPendingApplications } from "@/features/application/hooks/application";
import { LOCALE_KEYS } from "@/locales";
import { ApplicationMiniList } from "./ApplicationMiniList";

export function PendingApplicationsMiniList() {
  const { applications, loading } = useLatestPendingApplications();
  return (
    <ApplicationMiniList
      headingKey={LOCALE_KEYS.common.pendingApplications}
      emptyKey={LOCALE_KEYS.application.errors.emptyList}
      applications={applications}
      loading={loading}
    />
  );
}
