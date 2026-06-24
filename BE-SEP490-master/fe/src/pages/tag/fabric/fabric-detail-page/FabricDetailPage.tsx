import { useMemo } from "react";
import { useParams, useLocation } from "react-router-dom";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { FabricDetail } from "@/features/tag/components/fabric/fabric-detail/FabricDetail";
import { mapFabricDetailDomainToUi } from "@/features/tag/entities/fabric";
import { useFabricDetail } from "@/features/tag/hooks/fabric/useFabricDetail";
import { mapFabricDetailError } from "@/features/tag/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./FabricDetailPage.module.css";

const TAG = LOCALE_KEYS.tag;

export function FabricDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  } | null;
  const fromOutboundNoteFlow = Boolean(locationState?.returnPath);
  const fromSketch =
    locationState?.from === "sketch" && !!locationState?.sketchId;
  const fromProposal =
    locationState?.from === "proposal" &&
    !!locationState?.proposalId &&
    !!locationState?.sketchId;
  const fromSketchId = fromSketch ? (locationState?.sketchId ?? "") : "";
  const proposalId = fromProposal ? (locationState?.proposalId ?? "") : "";
  const proposalSketchId = fromProposal ? (locationState?.sketchId ?? "") : "";
  const sketchDetailState = fromProposal
    ? {
        from: "proposal",
        proposalId,
        sketchId: proposalSketchId,
      }
    : fromSketch
      ? {
          from: "sketch",
          sketchId: fromSketchId,
        }
      : undefined;
  const backHref = fromOutboundNoteFlow
    ? (locationState?.returnPath ?? ROUTES.fabricCategory.fabrics.path)
    : fromSketch
      ? ROUTES.rd.sketchDetail.to(fromSketchId)
      : fromProposal
        ? `${ROUTES.application.proposalDetail.to(proposalId)}?lookupBy=proposalId`
        : ROUTES.fabricCategory.fabrics.path;
  const backText = fromOutboundNoteFlow
    ? (locationState?.returnText ?? MESSAGES.navigation.backToList.fabric)
    : fromSketch
      ? MESSAGES.navigation.backToDetail.sketch
      : fromProposal
        ? MESSAGES.navigation.backToDetail.proposal
        : MESSAGES.navigation.backToList.fabric;

  const { fabric, loading, error, response } = useFabricDetail({
    id: id ?? "",
  });
  const errorMessage = error ? mapFabricDetailError(error) : undefined;
  const canUpdateFabric = response?.perms?.canUpdateFabric ?? false;
  const canViewSketchDetail = response?.perms?.canViewSketchDetail ?? false;
  const fabricUi = useMemo(
    () => (fabric ? mapFabricDetailDomainToUi(fabric) : undefined),
    [fabric],
  );
  const showIconButton = useIconButton();

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(TAG.fabric.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(TAG.fabric.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          <div className={styles.mainActions}>
            <EditDataButton
              to={ROUTES.fabricCategory.updateFabric.to(id)}
              disabled={!canUpdateFabric}
              iconOnly={showIconButton}
              state={
                fromProposal
                  ? { from: "proposal", proposalId, sketchId: proposalSketchId }
                  : fromSketch
                    ? { from: "sketch", sketchId: fromSketchId }
                    : undefined
              }
            />
          </div>
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!fabric}
        emptyMessage={translateKey(TAG.fabric.errors.notFound)}
      >
        <FabricDetail
          fabricUi={fabricUi!}
          canViewSketchDetail={canViewSketchDetail}
          sketchDetailState={sketchDetailState}
        />
      </DataState>
    </section>
  );
}
