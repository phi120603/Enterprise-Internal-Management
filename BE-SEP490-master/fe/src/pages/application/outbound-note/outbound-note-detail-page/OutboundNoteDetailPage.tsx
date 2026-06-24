import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { OutboundNoteDetail } from "@/features/application/components/outbound-note";
import { mapOutboundNoteBaseDetailDomainToUi } from "@/features/application/entities/outbound-note";
import { useOutboundNoteDetail } from "@/features/application/hooks/outbound-note";
import { mapOutboundNoteDetailError } from "@/features/application/utils/map-error/mapOutboundNoteError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useOutboundNoteReview } from "@/features/application/hooks/outbound-note";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  LoadingState,
  LOADING_MODE,
} from "@/components/states/loading-state/LoadingState";
import styles from "./OutboundNoteDetailPage.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;
const OPEN_SKETCH_ACCORDION_BY_DEFAULT = false;

export function OutboundNoteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    itemId?: string;
    warehouseId?: string | null;
  } | null;
  const { backHref, backText } = useApplicationBackNav(
    ROUTES.application.outboundNotes.path,
    MESSAGES.navigation.backToList.outboundNote,
  );
  const fromItemDetail =
    locationState?.from === "item-detail" && !!locationState?.itemId;
  const itemId = locationState?.itemId ?? "";
  const warehouseId = locationState?.warehouseId ?? null;
  const itemDetailHref = warehouseId
    ? `${ROUTES.inventory.itemDetail.to(itemId)}?warehouseId=${warehouseId}`
    : ROUTES.inventory.itemDetail.to(itemId);
  const resolvedBackHref = fromItemDetail ? itemDetailHref : backHref;
  const resolvedBackText = fromItemDetail
    ? MESSAGES.navigation.backToDetail.item
    : backText;
  const lookupBy =
    searchParams.get("lookupBy") === "applicationId" ? "applicationId" : "id";

  const {
    response,
    outboundNote,
    sketch,
    canViewFabricDetail,
    loading,
    error,
  } = useOutboundNoteDetail({
    id: id ?? "",
    lookupBy,
  });

  const outboundNoteUi = outboundNote
    ? mapOutboundNoteBaseDetailDomainToUi(outboundNote)
    : undefined;
  const sketchUi = sketch ? mapSketchDetailDomainToUi(sketch) : null;
  const errorMessage = error ? mapOutboundNoteDetailError(error) : undefined;

  const review = useOutboundNoteReview({
    outboundNoteId: outboundNote?.id ?? "",
    fallbackErrorMessage: translateKey(OBN.errors.loadDetailFailed),
    onSuccess: async () => {
      window.location.reload();
    },
  });

  const canReview = response?.perms.canReview === true;
  const canUpdate = response?.perms.canUpdate === true;

  if (!id) {
    return (
      <InvalidIdState
        backHref={resolvedBackHref}
        backText={resolvedBackText}
        message={translateKey(OBN.errors.invalidId)}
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
              title={translateKey(OBN.pages.detail)}
              backText={resolvedBackText}
              backHref={resolvedBackHref}
            />
          </div>
          <div className={styles.rightHeaderSection}>
            <EditDataButton
              to={ROUTES.application.updateOutboundNote.to(id)}
              disabled={!canUpdate}
              label={translateKey(LOCALE_KEYS.common.updateAction)}
            />
          </div>
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!outboundNote}
          emptyMessage={translateKey(OBN.errors.notFound)}
        >
          {outboundNote && outboundNoteUi ? (
            <OutboundNoteDetail
              outboundNote={outboundNoteUi}
              sketchUi={sketchUi}
              canViewFabricDetail={canViewFabricDetail}
              openSketchAccordionByDefault={OPEN_SKETCH_ACCORDION_BY_DEFAULT}
              sketchFabricDetailState={{
                from: "outbound-note-detail",
                returnPath: `${ROUTES.application.outboundNoteDetail.to(id)}?lookupBy=${lookupBy}`,
                returnText: MESSAGES.navigation.backToDetail.outboundNote,
              }}
              approvals={outboundNote.application.approvals}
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
