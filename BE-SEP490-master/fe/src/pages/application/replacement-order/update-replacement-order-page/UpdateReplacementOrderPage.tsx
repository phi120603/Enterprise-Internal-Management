import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ReplacementOrderForm } from "@/features/application/components/replacement-order";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useReplacementOrderUpdateContext } from "@/features/application/hooks/replacement-order";
import { useUpdateReplacementOrderMutation } from "@/features/application/hooks/mutation/replacement-order";
import {
  mapReplacementOrderDetailDomainToFormData,
  type ReplacementOrderFormData,
} from "@/features/application/entities/replacement-order";
import {
  mapReplacementOrderDetailError,
  mapUpdateReplacementOrderError,
} from "@/features/application/utils";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateReplacementOrderPage.module.css";

const REPLACEMENT_ORDER = LOCALE_KEYS.application.replacementOrder;

export function UpdateReplacementOrderPage() {
  const { id } = useParams<{ id: string }>();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const {
    response: updateContext,
    loading: updateContextLoading,
    error: updateContextError,
  } = useReplacementOrderUpdateContext({ id: id ?? "" });

  const initialValues = useMemo(
    () =>
      updateContext?.replacementOrder
        ? mapReplacementOrderDetailDomainToFormData(
            updateContext.replacementOrder,
          )
        : undefined,
    [updateContext],
  );

  const updateMutation = useUpdateReplacementOrderMutation();

  const handleSubmit = async (data: ReplacementOrderFormData) => {
    if (!id) return;

    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({ id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.application.replacementOrderDetail.to(id),
      });
    } catch (err) {
      setApiError(mapUpdateReplacementOrderError(err));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.application.replacementOrders.path}
        backText={MESSAGES.navigation.backToList.replacementOrder}
        message={translateKey(REPLACEMENT_ORDER.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(REPLACEMENT_ORDER.pages.update)}
          backText={MESSAGES.navigation.backToList.replacementOrder}
          backHref={ROUTES.application.replacementOrderDetail.to(id)}
        />
      </div>

      <DataState
        loading={updateContextLoading}
        error={!!updateContextError}
        errorMessage={
          updateContextError
            ? mapReplacementOrderDetailError(updateContextError)
            : undefined
        }
        isEmpty={!updateContext || !initialValues}
        emptyMessage={translateKey(REPLACEMENT_ORDER.errors.notFound)}
      >
        <ReplacementOrderForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues!}
          onSubmit={handleSubmit}
          pending={updateMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          softGrns={
            updateContext?.replacementOrder
              ? [
                  {
                    id: updateContext.replacementOrder.qc.softGrn.id,
                    title: updateContext.replacementOrder.qc.softGrn.title,
                    status: updateContext.replacementOrder.application.status,
                    qcCreated: true,
                    qcApproved: true,
                    roCreated: true,
                    hardGrnCreated: true,
                  },
                ]
              : []
          }
          contextLoading={updateContextLoading}
          initialItems={updateContext?.replacementOrder?.items ?? []}
        />
      </DataState>
    </section>
  );
}
