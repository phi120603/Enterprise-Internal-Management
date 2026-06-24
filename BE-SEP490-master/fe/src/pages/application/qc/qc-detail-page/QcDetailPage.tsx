import { useParams, useSearchParams } from "react-router-dom";
import { useQcDetail } from "@/features/application/hooks/qc";
import { QcDetail } from "@/features/application/components/qc";
import { mapQcBaseDetailDomainToUi } from "@/features/application/entities/qc";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useQcReview } from "@/features/application/hooks/qc";
import { mapQcDetailError } from "@/features/application/utils";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import styles from "./QcDetailPage.module.css";

const QC = LOCALE_KEYS.application.qc;

export function QcDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { backHref, backText } = useApplicationBackNav(
    ROUTES.application.qcs.path,
    MESSAGES.navigation.backToList.qc,
  );
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";

  const { response, qc, loading, error } = useQcDetail({
    id: id ?? "",
    lookupBy,
  });
  const qcUi = qc ? mapQcBaseDetailDomainToUi(qc) : undefined;
  const errorMessage = error ? mapQcDetailError(error) : undefined;
  const review = useQcReview({
    qcId: qc?.id ?? "",
    fallbackErrorMessage: translateKey(QC.errors.loadDetailFailed),
    onSuccess: async () => {
      window.location.reload();
    },
  });
  const canReview = response?.perms.canReview === true;
  const canUpdate = response?.perms.canUpdate === true;

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(QC.errors.invalidId)}
      />
    );
  }

  return (
    <>
      {review.reloading && <LoadingState mode={LOADING_MODE.appArea} />}
      <section className={styles.pageContent}>
        <div className={styles.header}>
          <div className={styles.leftHeaderSection}>
            <PageTitle
              title={translateKey(QC.pages.detail)}
              backText={backText}
              backHref={backHref}
            />
          </div>

          <div className={styles.rightHeaderSection}>
            <EditDataButton
              to={ROUTES.application.updateQc.to(id)}
              disabled={!canUpdate}
              label={translateKey(LOCALE_KEYS.common.updateAction)}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!qc}
          emptyMessage={translateKey(QC.errors.notFound)}
        >
          {qc && qcUi && (
            <QcDetail
              qc={qcUi}
              approvals={qc.application.approvals}
              canReview={canReview}
              needReview={response?.needReview}
              currentStep={response?.currentStep}
              {...review}
            />
          )}
        </DataState>
      </section>
    </>
  );
}
