import { UncForm } from "@/features/accounting/components/unc";
import { useUpdateUncMutation } from "@/features/accounting/hooks/mutation/unc";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  mapUncDomainToForm,
  type UncFormData,
} from "@/features/accounting/entities/unc";
import styles from "./UpdateUncPage.module.css";
import { useUncDetail } from "@/features/accounting/hooks/unc";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapUncDetailError,
  mapUpdateUncError,
} from "@/features/accounting/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const ACC = LOCALE_KEYS.accounting;

export function UpdateUncPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();

  const { unc, loading, error } = useUncDetail({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapUncDetailError(error) : undefined;

  const initialUncFormValues = useMemo(
    () => (unc ? mapUncDomainToForm(unc) : undefined),
    [unc],
  );

  const updateUncMutation = useUpdateUncMutation();

  const handleSubmit = async (data: UncFormData) => {
    setApiError(undefined);

    try {
      await updateUncMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      navigate(ROUTES.accounting.uncDetail.path.replace(":id", id!));
    } catch (err) {
      const message = mapUpdateUncError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.accounting.uncs.path}
        backText={MESSAGES.navigation.backToList.unc}
        message={translateKey(ACC.unc.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(ACC.unc.pages.update)}
          backText={MESSAGES.navigation.backToDetail.unc}
          backHref={ROUTES.accounting.uncDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!unc}
        emptyMessage={translateKey(ACC.unc.errors.notFound)}
      >
        <UncForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialUncFormValues!}
          onSubmit={handleSubmit}
          pending={updateUncMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
        />
      </DataState>
    </section>
  );
}
