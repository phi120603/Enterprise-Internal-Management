import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { SoftGrnDetail } from "@/features/application/components/soft-grn";
import { mapSoftGrnDetailDomainToUi } from "@/features/application/entities/soft-grn";
import { useSoftGrnDetail } from "@/features/application/hooks/soft-grn";
import { mapSoftGrnDetailError } from "@/features/application/utils/map-error/mapSoftGrnError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useSoftGrnReview } from "@/features/application/hooks/soft-grn";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { APP_CONFIG } from "@/data/config/app.config";
import styles from "./SoftGrnDetailPage.module.css";

const GRN = LOCALE_KEYS.application.softGrn;

export function SoftGrnDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { backHref, backText } = useApplicationBackNav(
    ROUTES.application.softGrns.path,
    MESSAGES.navigation.backToList.softGrn,
  );
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";
  const currentPath = `${location.pathname}${location.search}`;

  const { response, softGrn, loading, error } = useSoftGrnDetail({
    id: id ?? "",
    lookupBy,
  });
  const softGrnUi = softGrn ? mapSoftGrnDetailDomainToUi(softGrn) : undefined;
  const sketchUi = response?.sketch?.sketch
    ? mapSketchDetailDomainToUi(response.sketch.sketch)
    : null;
  const canViewFabricDetail =
    response?.sketch?.perms.canViewFabricDetail ?? false;
  const errorMessage = error ? mapSoftGrnDetailError(error) : undefined;
  const review = useSoftGrnReview({
    softGrnId: softGrn?.id ?? "",
    fallbackErrorMessage: translateKey(GRN.errors.loadDetailFailed),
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
        message={translateKey(GRN.errors.invalidId)}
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
              title={translateKey(GRN.pages.detail)}
              backText={backText}
              backHref={backHref}
            />
          </div>

          <div>
            <EditDataButton
              to={ROUTES.application.updateSoftGrn.to(id)}
              disabled={!canUpdate}
              label={translateKey(LOCALE_KEYS.common.updateAction)}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!softGrn}
          emptyMessage={translateKey(GRN.errors.notFound)}
        >
          {softGrn && softGrnUi ? (
            <SoftGrnDetail
              softGrn={softGrnUi}
              sketchUi={sketchUi}
              canViewFabricDetail={canViewFabricDetail}
              openSketchAccordionByDefault={
                APP_CONFIG.ui.accordion.softGrnDetailSketchDefaultOpen
              }
              sketchFabricDetailState={{
                from: "soft-grn-detail",
                returnPath: currentPath,
                returnText: MESSAGES.navigation.backToDetail.softGrn,
              }}
              approvals={softGrn.application.approvals}
              canReview={canReview}
              needReview={response?.needReview}
              currentStep={response?.currentStep}
              sourceDetailState={{
                from: "soft-grn-detail",
                returnPath: currentPath,
                returnText: MESSAGES.navigation.backToDetail.softGrn,
              }}
              {...review}
            />
          ) : null}
        </DataState>
      </section>
    </>
  );
}
