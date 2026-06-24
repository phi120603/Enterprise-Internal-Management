import { useParams } from "react-router-dom";
import { useUncDetail } from "@/features/accounting/hooks/unc";
import { UncDetail } from "@/features/accounting/components/unc";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./UncDetailPage.module.css";
import { mapUncDetailError } from "@/features/accounting/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapUncDetailDomainToUi } from "@/features/accounting/entities/unc";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const ACC = LOCALE_KEYS.accounting;

export function UncDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { unc, loading, error } = useUncDetail({ id: id ?? "" });
  const errorMessage = error ? mapUncDetailError(error) : undefined;
  const uncUi = useMemo(
    () => (unc ? mapUncDetailDomainToUi(unc) : undefined),
    [unc],
  );
  const showIconButton = useIconButton();

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.accounting.uncs.path}
        backText={MESSAGES.navigation.backToList.unc}
        message={translateKey(ACC.unc.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(ACC.unc.pages.detail)}
            backText={MESSAGES.navigation.backToList.unc}
            backHref={ROUTES.accounting.uncs.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.accounting.updateUnc.path.replace(":id", id)}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.accounting.updateUnc.path.replace(":id", id)}
                  iconOnly
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!unc}
        emptyMessage={translateKey(ACC.unc.errors.notFound)}
      >
        <UncDetail uncUi={uncUi!} />
      </DataState>
    </section>
  );
}
