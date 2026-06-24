import { useParams, useSearchParams } from "react-router-dom";
import { useHardGrnDetail } from "@/features/application/hooks/hard-grn";
import { HardGrnDetail } from "@/features/application/components/hard-grn";
import { mapHardGrnBaseDetailDomainToUi } from "@/features/application/entities/hard-grn";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useHardGrnReview } from "@/features/application/hooks/hard-grn";
import { mapHardGrnDetailError } from "@/features/application/utils";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import styles from "./HardGrnDetailPage.module.css";

const QC = LOCALE_KEYS.application.hardGrn;

export function HardGrnDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { backHref, backText } = useApplicationBackNav(
    ROUTES.application.hardGrns.path,
    MESSAGES.navigation.backToList.hardGrn,
  );
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";

  const { response, hardGrn, loading, error } = useHardGrnDetail({
    id: id ?? "",
    lookupBy,
  });
  const hardGrnUi = hardGrn
    ? mapHardGrnBaseDetailDomainToUi(hardGrn)
    : undefined;
  const errorMessage = error ? mapHardGrnDetailError(error) : undefined;
  const review = useHardGrnReview({
    hardGrnId: hardGrn?.id ?? "",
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
              to={ROUTES.application.updateHardGrn.to(id)}
              disabled={!canUpdate}
              label={translateKey(LOCALE_KEYS.common.updateAction)}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!hardGrn}
          emptyMessage={translateKey(QC.errors.notFound)}
        >
          {hardGrn && hardGrnUi && (
            <HardGrnDetail
              hardGrn={hardGrnUi}
              approvals={hardGrn.application.approvals}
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
