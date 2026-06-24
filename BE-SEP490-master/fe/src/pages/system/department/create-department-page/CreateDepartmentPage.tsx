import { DepartmentForm } from "@/features/system/components/department";
import { useCreateDepartmentMutation } from "@/features/system/hooks/mutation/department";
import { useDepartmentCreateContext } from "@/features/system/hooks/department";
import { ROUTES } from "@/data/config/routing/routes";
import { type DepartmentFormData } from "@/entities/department";
import styles from "../update-department-page/UpdateDepartmentPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { mapCreateDepartmentError } from "@/features/system/utils";
import { useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { translateKey, Toast } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { MESSAGES } from "@/data/constants/messages";
import { DataState } from "@/components/states/DataState";

const SYSTEM = LOCALE_KEYS.system;

export function CreateDepartmentPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const { loading, error } = useDepartmentCreateContext();
  const contextErrorMessage = error
    ? translateKey(SYSTEM.department.errors.loadDetailFailed)
    : undefined;

  const createDepartmentMutation = useCreateDepartmentMutation();

  const handleSubmit = async (data: DepartmentFormData) => {
    setApiError(undefined);

    try {
      const result = await createDepartmentMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.system.departmentDetail.to(result.id) });
    } catch (err) {
      const message = mapCreateDepartmentError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(SYSTEM.department.pages.create)}
          backText={MESSAGES.navigation.backToList.department}
          backHref={ROUTES.system.departments.path}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={contextErrorMessage}
      >
        <DepartmentForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createDepartmentMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
