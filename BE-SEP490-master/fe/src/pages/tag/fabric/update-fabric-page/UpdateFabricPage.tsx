import { useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { FabricForm } from "@/features/tag/components/fabric/fabric-form/FabricForm";
import {
  mapFabricDomainToForm,
  type FabricFormData,
} from "@/features/tag/entities/fabric";
import { useFabricUpdateContext } from "@/features/tag/hooks/fabric";
import { useUpdateFabricMutation } from "@/features/tag/hooks/mutation/fabric";
import {
  mapFabricDetailError,
  mapUpdateFabricError,
} from "@/features/tag/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateFabricPage.module.css";

const TAG = LOCALE_KEYS.tag;

export function UpdateFabricPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  } | null;
  const fromSketch =
    locationState?.from === "sketch" && !!locationState?.sketchId;
  const fromProposal =
    locationState?.from === "proposal" &&
    !!locationState?.proposalId &&
    !!locationState?.sketchId;
  const sketchId = locationState?.sketchId ?? "";
  const proposalId = locationState?.proposalId ?? "";
  const backHref = id
    ? ROUTES.fabricCategory.fabricDetail.to(id)
    : ROUTES.fabricCategory.fabrics.path;
  const backText = fromProposal
    ? MESSAGES.navigation.backToDetail.proposal
    : fromSketch
      ? MESSAGES.navigation.backToDetail.sketch
      : MESSAGES.navigation.backToDetail.fabric;

  const { fabric, loading, error } = useFabricUpdateContext({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapFabricDetailError(error) : undefined;

  const initialFabricFormValues = useMemo(
    () => (fabric ? mapFabricDomainToForm(fabric) : undefined),
    [fabric],
  );

  const updateFabricMutation = useUpdateFabricMutation();

  const handleSubmit = async (data: FabricFormData) => {
    setApiError(undefined);

    try {
      await updateFabricMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      navigate(ROUTES.fabricCategory.fabricDetail.to(id!), {
        state: fromProposal
          ? { from: "proposal", proposalId, sketchId }
          : fromSketch
            ? { from: "sketch", sketchId }
            : undefined,
      });
    } catch (err) {
      const message = mapUpdateFabricError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.fabricCategory.fabrics.path}
        backText={MESSAGES.navigation.backToList.fabric}
        message={translateKey(TAG.fabric.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(TAG.fabric.pages.update)}
          backText={backText}
          backHref={backHref}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!fabric}
        emptyMessage={translateKey(TAG.fabric.errors.notFound)}
      >
        <FabricForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialFabricFormValues!}
          onSubmit={handleSubmit}
          pending={updateFabricMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
        />
      </DataState>
    </section>
  );
}
