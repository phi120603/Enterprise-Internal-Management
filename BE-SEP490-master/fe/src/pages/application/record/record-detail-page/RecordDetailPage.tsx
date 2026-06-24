import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { useRecordDetail } from "@/features/application/hooks/record";
import { RecordDetail } from "@/features/application/components/record";
import { mapRecordDetailDomainToUi } from "@/features/application/entities/record";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import styles from "./RecordDetailPage.module.css";
import { mapRecordDetailError } from "@/features/application/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useRecordReview } from "@/features/application/hooks/record";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";

const RECORD = LOCALE_KEYS.application.record;

export function RecordDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    vendorId?: string;
    returnPath?: string;
    returnText?: string;
  } | null;
  const defaultBackNav = useApplicationBackNav(
    ROUTES.application.records.path,
    MESSAGES.navigation.backToList.record,
  );
  const backHref =
    locationState?.returnPath ??
    (locationState?.from === "vendor" && locationState.vendorId
      ? ROUTES.system.vendorDetail.to(locationState.vendorId)
      : defaultBackNav.backHref);
  const backText =
    locationState?.returnText ??
    (locationState?.from === "vendor" && locationState.vendorId
      ? MESSAGES.navigation.backToDetail.vendor
      : defaultBackNav.backText);
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";

  const { response, loading, error } = useRecordDetail(id, lookupBy);
  const record = response?.record;
  const recordUi = record ? mapRecordDetailDomainToUi(record) : undefined;
  const sketchUi = response?.sketch?.sketch
    ? mapSketchDetailDomainToUi(response.sketch.sketch)
    : null;
  const canViewFabricDetail =
    response?.sketch?.perms.canViewFabricDetail ?? false;
  const errorMessage = error ? mapRecordDetailError(error) : undefined;
  const review = useRecordReview({
    recordId: record?.id ?? "",
    fallbackErrorMessage: translateKey(RECORD.errors.loadDetailFailed),
    onSuccess: async () => {
      window.location.reload();
    },
  });
  const canReview = response?.perms.canReview === true;

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(RECORD.errors.invalidId)}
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
              title={translateKey(RECORD.pages.detail)}
              backText={backText}
              backHref={backHref}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!record}
          emptyMessage={translateKey(RECORD.errors.notFound)}
        >
          {record && recordUi ? (
            <RecordDetail
              record={recordUi}
              sketchUi={sketchUi}
              canViewFabricDetail={canViewFabricDetail}
              sketchFabricDetailState={{
                from: "record-detail",
                returnPath: `${ROUTES.application.recordDetail.to(id)}?lookupBy=${lookupBy}`,
                returnText: MESSAGES.navigation.backToDetail.record,
              }}
              openSketchAccordionByDefault={
                APP_CONFIG.ui.accordion.recordDetailSketchDefaultOpen
              }
              approvals={record.application.approvals}
              imageUrl={record.imageUrl}
              canReview={canReview}
              needReview={response?.needReview}
              currentStep={response?.currentStep}
              {...review}
            />
          ) : null}
        </DataState>
      </section>
    </>
  );
}
