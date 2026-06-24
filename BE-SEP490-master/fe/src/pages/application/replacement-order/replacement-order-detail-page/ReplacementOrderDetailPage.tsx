import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { useReplacementOrderDetail } from "@/features/application/hooks/replacement-order";
import { ReplacementOrderDetail } from "@/features/application/components/replacement-order";
import { mapReplacementOrderBaseDetailDomainToUi } from "@/features/application/entities/replacement-order";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useReplacementOrderReview } from "@/features/application/hooks/replacement-order";
import { mapReplacementOrderDetailError } from "@/features/application/utils";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import styles from "./ReplacementOrderDetailPage.module.css";

const QC = LOCALE_KEYS.application.replacementOrder;

export function ReplacementOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const locationState = location.state as {
    from?: string;
    returnPath?: string;
    returnText?: string;
  } | null;
  const defaultBackNav = useApplicationBackNav(
    ROUTES.application.replacementOrders.path,
    MESSAGES.navigation.backToList.replacementOrder,
  );
  const backHref = locationState?.returnPath ?? defaultBackNav.backHref;
  const backText = locationState?.returnText ?? defaultBackNav.backText;
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";

  const { response, replacementOrder, loading, error } =
    useReplacementOrderDetail({
      id: id ?? undefined,
      lookupBy,
    });
  const replacementOrderUi = replacementOrder
    ? mapReplacementOrderBaseDetailDomainToUi(replacementOrder)
    : undefined;
  const errorMessage = error
    ? mapReplacementOrderDetailError(error)
    : undefined;
  const review = useReplacementOrderReview({
    replacementOrderId: replacementOrder?.id ?? "",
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
              to={ROUTES.application.updateReplacementOrder.to(id)}
              disabled={!canUpdate}
              label={translateKey(LOCALE_KEYS.common.updateAction)}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!replacementOrder}
          emptyMessage={translateKey(QC.errors.notFound)}
        >
          {replacementOrder && replacementOrderUi && (
            <ReplacementOrderDetail
              replacementOrder={replacementOrderUi}
              approvals={replacementOrder.application.approvals}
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
