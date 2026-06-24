import { CollectionForm } from "@/features/rd/components/collection";
import { useCreateCollectionMutation } from "@/features/rd/hooks/mutation/collection";
import {
  useCollectionCreateContext,
  useCollectionDetail,
} from "@/features/rd/hooks/collection";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  type CollectionFormData,
  mapCollectionDomainToForm,
} from "@/entities/collection";
import styles from "./CreateCollectionPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useEffect, useMemo, useState } from "react";
import {
  mapCreateCollectionError,
  buildPlanSelectOptions,
} from "@/features/rd/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useNavigationBlocker } from "@/hooks/ui";

const RD = LOCALE_KEYS.rd;

type CollectionRedirectTarget = {
  path: string;
  state?: { redirectTo: string };
};

export function CreateCollectionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const copyFromId = searchParams.get("copyFrom") ?? "";
  const fromState = location.state as {
    from?: string;
    collectionId?: string;
    planId?: string;
    redirectTo?: string;
  } | null;
  const fromCollection =
    fromState?.from === "collection" && !!fromState?.collectionId;
  const fromPlan = fromState?.from === "plan" && !!fromState?.planId;
  const [apiError, setApiError] = useState<string | undefined>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] =
    useState<CollectionRedirectTarget | null>(null);
  const createCollectionMutation = useCreateCollectionMutation();

  useNavigationBlocker({
    when: () => isFormDirty && !redirectTarget,
  });

  useEffect(() => {
    if (!redirectTarget) return;

    navigate(redirectTarget.path, {
      state: redirectTarget.state,
    });
  }, [navigate, redirectTarget]);

  const createContextQuery = useCollectionCreateContext();
  const plans = createContextQuery.response?.designPlans ?? [];
  const loadingPlans = createContextQuery.loading;
  const errorPlans = createContextQuery.error;

  const planOptions = useMemo(
    () => buildPlanSelectOptions(errorPlans ? [] : plans),
    [plans, errorPlans],
  );

  const { response: copySourceResponse } = useCollectionDetail({
    id: copyFromId,
  });
  const copySource = copySourceResponse?.collection ?? null;

  const initialValues = useMemo(() => {
    const baseValues =
      copyFromId && copySource
        ? mapCollectionDomainToForm(copySource)
        : undefined;

    if (!fromState?.planId) {
      return baseValues;
    }

    return {
      planId: fromState.planId,
      name: baseValues?.name ?? "",
      code: baseValues?.code ?? "",
    };
  }, [copyFromId, copySource, fromState?.planId]);

  const handleSubmit = async (data: CollectionFormData) => {
    setApiError(undefined);

    try {
      const newCollection = await createCollectionMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.COLLECTION_FORM);
      setIsFormDirty(false);

      if (fromPlan && fromState?.redirectTo) {
        setRedirectTarget({
          path: ROUTES.rd.collectionDetail.to(newCollection.id),
          state: { redirectTo: fromState.redirectTo },
        });
      } else {
        setRedirectTarget({
          path:
            fromState?.redirectTo ??
            ROUTES.rd.collectionDetail.to(newCollection.id),
        });
      }
    } catch (err) {
      const message = mapCreateCollectionError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(RD.collection.pages.create)}
          backText={
            fromPlan
              ? MESSAGES.navigation.backToDetail.plan
              : fromCollection
                ? MESSAGES.navigation.backToDetail.collection
                : MESSAGES.navigation.backToList.collection
          }
          backHref={
            fromPlan
              ? (fromState!.redirectTo ??
                ROUTES.planning.planDetail.to(fromState!.planId!))
              : fromCollection
                ? ROUTES.rd.collectionDetail.to(fromState!.collectionId!)
                : ROUTES.rd.collections.path
          }
        />
      </div>

      <CollectionForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createCollectionMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={setIsFormDirty}
        planOptions={planOptions}
        loadingPlans={loadingPlans}
        initialValues={initialValues}
        lockPlanSelection={fromPlan}
      />
    </section>
  );
}
