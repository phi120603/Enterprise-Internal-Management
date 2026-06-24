import { useLatestApplications } from "@/features/application/hooks/application";
import { LOCALE_KEYS } from "@/locales";
import { ApplicationMiniList } from "./ApplicationMiniList";

export function LatestApplicationsMiniList() {
  const { applications, loading } = useLatestApplications();
  return (
    <ApplicationMiniList
      headingKey={LOCALE_KEYS.common.latestApplications}
      emptyKey={LOCALE_KEYS.application.errors.emptyList}
      applications={applications}
      loading={loading}
    />
  );
}
