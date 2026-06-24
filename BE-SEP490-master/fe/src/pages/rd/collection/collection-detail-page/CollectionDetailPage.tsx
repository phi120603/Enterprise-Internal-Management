import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useCollectionDetail } from "@/features/rd/hooks/collection";
import { CollectionDetail } from "@/features/rd/components/collection";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { CopyDataButton } from "@/components/composite/buttons/copy-data-button/CopyDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./CollectionDetailPage.module.css";
import { mapCollectionDetailError } from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapCollectionDetailDomainToUi } from "@/entities/collection";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const RD = LOCALE_KEYS.rd;

export function CollectionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { redirectTo?: string } | null)
    ?.redirectTo;

  function handleViewDraftDetail(draftId: string) {
    if (!canViewDraftDetail) return;
    navigate(ROUTES.rd.draftDetail.to(draftId), {
      state: { from: "collection", collectionId: id },
    });
  }

  const { response, loading, error } = useCollectionDetail({ id: id ?? "" });
  const collection = response?.collection ?? null;
  const canUpdateCollection = response?.perms.canUpdateCollection ?? false;
  const canCreateCollection = response?.perms.canCreateCollection ?? false;
  const canViewDraftDetail = response?.perms.canViewDraftDetail ?? false;
  const canCreateDraft = response?.perms.canCreateDraft ?? false;
  const errorMessage = error ? mapCollectionDetailError(error) : undefined;
  const collectionUi = useMemo(
    () => (collection ? mapCollectionDetailDomainToUi(collection) : undefined),
    [collection],
  );
  const showIconButton = useIconButton();

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.rd.collections.path}
        backText={MESSAGES.navigation.backToList.collection}
        message={translateKey(RD.collection.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RD.collection.pages.detail)}
            backText={
              redirectTo
                ? MESSAGES.navigation.backToDetail.plan
                : MESSAGES.navigation.backToList.collection
            }
            backHref={redirectTo ?? ROUTES.rd.collections.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <CopyDataButton
                to={`${ROUTES.rd.createCollection.path}?copyFrom=${id}`}
                disabled={!canCreateCollection}
                state={{ from: "collection", collectionId: id }}
              />
              <EditDataButton
                to={ROUTES.rd.updateCollection.to(id)}
                disabled={!canUpdateCollection}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <CopyDataButton
                  to={`${ROUTES.rd.createCollection.path}?copyFrom=${id}`}
                  iconOnly
                  disabled={!canCreateCollection}
                  state={{ from: "collection", collectionId: id }}
                />
                <EditDataButton
                  to={ROUTES.rd.updateCollection.to(id)}
                  disabled={!canUpdateCollection}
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
        isEmpty={!collection}
        emptyMessage={translateKey(RD.collection.errors.notFound)}
      >
        <CollectionDetail
          collectionUi={collectionUi!}
          onViewDraftDetail={handleViewDraftDetail}
          canViewDraftDetail={canViewDraftDetail}
          canCreateDraft={canCreateDraft}
        />
      </DataState>
    </section>
  );
}
