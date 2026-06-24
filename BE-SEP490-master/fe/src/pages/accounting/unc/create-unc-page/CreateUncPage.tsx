import { UncForm } from "@/features/accounting/components/unc";
import { useCreateUncMutation } from "@/features/accounting/hooks/mutation/unc";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type UncFormData } from "@/features/accounting/entities/unc";
import styles from "./CreateUncPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useState } from "react";
import { mapCreateUncError } from "@/features/accounting/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

const ACC = LOCALE_KEYS.accounting;

export function CreateUncPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | undefined>();
  const createUncMutation = useCreateUncMutation();

  const handleSubmit = async (data: UncFormData) => {
    setApiError(undefined);

    try {
      const newUnc = await createUncMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.UNC_FORM);
      navigate(ROUTES.accounting.uncDetail.to(newUnc.id));
    } catch (err) {
      const message = mapCreateUncError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(ACC.unc.pages.create)}
          backText={MESSAGES.navigation.backToList.unc}
          backHref={ROUTES.accounting.uncs.path}
        />
      </div>

      <UncForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createUncMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
      />
    </section>
  );
}
