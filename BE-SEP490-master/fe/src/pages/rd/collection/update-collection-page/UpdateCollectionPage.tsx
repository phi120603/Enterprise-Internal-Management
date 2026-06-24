import { CollectionForm } from "@/features/rd/components/collection";
import { useUpdateCollectionMutation } from "@/features/rd/hooks/mutation/collection";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  mapCollectionDomainToForm,
  type CollectionFormData,
} from "@/entities/collection";
import styles from "./UpdateCollectionPage.module.css";
import { useCollectionUpdateContext } from "@/features/rd/hooks/collection";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapCollectionDetailError,
  mapUpdateCollectionError,
} from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDirtyFormNavigation } from "@/hooks/ui";

const RD = LOCALE_KEYS.rd;

export function UpdateCollectionPage() {
  const { id } = useParams<{ id: string }>();

  const {
    response: collection,
    loading,
    error,
  } = useCollectionUpdateContext({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapCollectionDetailError(error) : undefined;

  const initialCollectionFormValues = useMemo(
    () => (collection ? mapCollectionDomainToForm(collection) : undefined),
    [collection],
  );

  const lockedPlanOptions = useMemo(
    () =>
      collection
        ? [{ value: collection.plan.planId, label: collection.plan.planName }]
        : [],
    [collection],
  );

  const updateCollectionMutation = useUpdateCollectionMutation();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const handleSubmit = async (data: CollectionFormData) => {
    setApiError(undefined);

    try {
      await updateCollectionMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.rd.collectionDetail.to(id!) });
    } catch (err) {
      const message = mapUpdateCollectionError(err);
      setApiError(message);
    }
  };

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
        <PageTitle
          title={translateKey(RD.collection.pages.update)}
          backText={MESSAGES.navigation.backToDetail.collection}
          backHref={ROUTES.rd.collectionDetail.to(id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!collection}
        emptyMessage={translateKey(RD.collection.errors.notFound)}
      >
        <CollectionForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialCollectionFormValues!}
          onSubmit={handleSubmit}
          pending={updateCollectionMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          planOptions={lockedPlanOptions}
        />
      </DataState>
    </section>
  );
}
