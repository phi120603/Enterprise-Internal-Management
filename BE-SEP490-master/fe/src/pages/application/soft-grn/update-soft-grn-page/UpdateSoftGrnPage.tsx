import { useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { SoftGrnForm } from "@/features/application/components/soft-grn";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useSoftGrnUpdateContext } from "@/features/application/hooks/soft-grn";
import { useUpdateSoftGrnMutation } from "@/features/application/hooks/mutation/soft-grn";
import {
  mapSoftGrnUpdateContextDomainToFormData,
  type SoftGrnFormData,
} from "@/features/application/entities/soft-grn";
import {
  mapSoftGrnDetailError,
  mapUpdateSoftGrnError,
} from "@/features/application/utils/map-error/mapSoftGrnError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateSoftGrnPage.module.css";

const GRN = LOCALE_KEYS.application.softGrn;

export function UpdateSoftGrnPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const {
    response: updateContext,
    loading: updateContextLoading,
    error: updateContextError,
  } = useSoftGrnUpdateContext({ id: id ?? "" });
  const currentPath = `${location.pathname}${location.search}`;

  const initialValues = useMemo(
    () =>
      updateContext
        ? mapSoftGrnUpdateContextDomainToFormData(updateContext)
        : undefined,
    [updateContext],
  );

  const updateMutation = useUpdateSoftGrnMutation();

  const handleSubmit = async (data: SoftGrnFormData) => {
    if (!id) return;

    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({ id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.application.softGrnDetail.to(id) });
    } catch (err) {
      setApiError(mapUpdateSoftGrnError(err));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.application.softGrns.path}
        backText={MESSAGES.navigation.backToList.softGrn}
        message={translateKey(GRN.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(GRN.pages.update)}
          backText={MESSAGES.navigation.backToList.softGrn}
          backHref={ROUTES.application.softGrnDetail.to(id)}
        />
      </div>

      <DataState
        loading={updateContextLoading}
        error={!!updateContextError}
        errorMessage={
          updateContextError
            ? mapSoftGrnDetailError(updateContextError)
            : undefined
        }
        isEmpty={!updateContext || !initialValues}
        emptyMessage={translateKey(GRN.errors.notFound)}
      >
        <SoftGrnForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues!}
          onSubmit={handleSubmit}
          pending={updateMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          records={
            updateContext?.record
              ? [
                  {
                    id: updateContext.record.id,
                    title: updateContext.record.title,
                    status: updateContext.record.application.status,
                    isSoftGrnCreated: true,
                  },
                ]
              : []
          }
          replacementOrders={
            updateContext?.replacementOrder
              ? [
                  {
                    id: updateContext.replacementOrder.id,
                    title: updateContext.replacementOrder.title,
                    status: updateContext.replacementOrder.application.status,
                    isSoftGrnCreated: true,
                  },
                ]
              : []
          }
          materialWarehouses={updateContext?.materialWarehouses ?? []}
          productWarehouses={updateContext?.productWarehouses ?? []}
          materials={updateContext?.materials ?? []}
          products={updateContext?.products ?? []}
          contextLoading={updateContextLoading}
          recordDetailOverride={updateContext?.record ?? null}
          replacementOrderDetailOverride={
            updateContext?.replacementOrder ?? null
          }
          sketchDetailResponseOverride={updateContext?.sketch ?? null}
          sketchFabricDetailState={{
            from: "soft-grn-update",
            returnPath: currentPath,
            returnText: MESSAGES.navigation.backToUpdate.softGrn,
          }}
          disableSourceFetching
        />
      </DataState>
    </section>
  );
}
