import { DepartmentForm } from "@/features/system/components/department";
import { useUpdateDepartmentMutation } from "@/features/system/hooks/mutation/department";
import { useDepartmentUpdateContext } from "@/features/system/hooks/department";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  mapDepartmentDomainToForm,
  type DepartmentFormData,
} from "@/entities/department";
import styles from "./UpdateDepartmentPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapDepartmentDetailError,
  mapUpdateDepartmentStatusWarningCode,
  mapUpdateDepartmentError,
} from "@/features/system/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { translateKey, Toast } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDirtyFormNavigation } from "@/hooks/ui";

const SYSTEM = LOCALE_KEYS.system;

export function UpdateDepartmentPage() {
  const { id } = useParams<{ id: string }>();

  const { response, loading, error } = useDepartmentUpdateContext({
    id: id ?? "",
  });
  const [apiError, setApiError] = useState<string | undefined>();
  const [statusWarning, setStatusWarning] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const errorMessage = error ? mapDepartmentDetailError(error) : undefined;

  const initialDepartmentFormValues = useMemo(
    () => (response ? mapDepartmentDomainToForm(response) : undefined),
    [response],
  );

  const updateDepartmentMutation = useUpdateDepartmentMutation();
  const statusLocked = !(response?.canUpdateStatus ?? true);
  const statusLockMessage = useMemo(() => {
    if (!response?.canUpdateStatus) {
      if (response?.isDepartmentNotEmpty) {
        return translateKey(
          SYSTEM.department.errors.statusUpdateNonEmptyForbidden,
        );
      }
      if (!response?.isPermittedToUpdateStatus) {
        return translateKey(
          SYSTEM.department.errors.statusUpdatePermissionDenied,
        );
      }

      return translateKey(SYSTEM.department.errors.statusUpdateLocked);
    }

    return undefined;
  }, [response]);

  const handleSubmit = async (data: DepartmentFormData) => {
    setApiError(undefined);
    setStatusWarning(undefined);

    try {
      const updatedDepartment = await updateDepartmentMutation.mutateAsync({
        id: id!,
        data,
        originalStatus: initialDepartmentFormValues?.status ?? data.status,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);

      if (updatedDepartment.statusUpdateApplied === false) {
        setStatusWarning(
          mapUpdateDepartmentStatusWarningCode(
            updatedDepartment.statusWarningCode,
          ) ?? translateKey(SYSTEM.department.errors.statusUpdateFailed),
        );
        return;
      }

      setRedirectTarget({
        path: ROUTES.system.departmentDetail.path.replace(
          ":id",
          updatedDepartment.id,
        ),
      });
    } catch (err) {
      const message = mapUpdateDepartmentError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.system.departments.path}
        backText={MESSAGES.navigation.backToList.department}
        message={translateKey(SYSTEM.department.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(SYSTEM.department.pages.update)}
          backText={MESSAGES.navigation.backToDetail.department}
          backHref={ROUTES.system.departmentDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!response}
        emptyMessage={translateKey(SYSTEM.department.errors.notFound)}
      >
        <DepartmentForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialDepartmentFormValues!}
          onSubmit={handleSubmit}
          pending={updateDepartmentMutation.isPending}
          apiError={apiError}
          statusLocked={statusLocked}
          statusLockMessage={statusLockMessage}
          statusWarning={statusWarning}
          onClearApiError={() => {
            setApiError(undefined);
            setStatusWarning(undefined);
          }}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
