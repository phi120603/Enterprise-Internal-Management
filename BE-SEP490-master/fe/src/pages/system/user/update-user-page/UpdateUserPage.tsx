import { UserForm } from "@/features/system/components/user";
import { useUpdateUserMutation } from "@/features/system/hooks/mutation/user";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { mapUserDomainToForm, type UserFormData } from "@/entities/user";
import styles from "./UpdateUserPage.module.css";
import { useUserUpdateContext } from "@/features/system/hooks/user";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapUpdateUserStatusWarningCode,
  mapUpdateUserError,
  mapUserDetailError,
  mapRolesToOptions,
} from "@/features/system/utils";
import { type CreateUserFormExtras } from "@/features/system/hooks/user/useCreateUserForm";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { useDirtyFormNavigation } from "@/hooks/ui";

const SYSTEM = LOCALE_KEYS.system;

export function UpdateUserPage() {
  const { id } = useParams<{ id: string }>();

  const { response, loading, error } = useUserUpdateContext({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const [statusWarning, setStatusWarning] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const errorMessage = error ? mapUserDetailError(error) : undefined;

  const initialUserFormValues = useMemo(
    () => (response ? mapUserDomainToForm(response) : undefined),
    [response],
  );

  const updateUserMutation = useUpdateUserMutation();

  const departmentOptions = useMemo(
    () =>
      (response?.departments ?? []).map((d) => ({
        value: d.code,
        label: d.name,
      })),
    [response],
  );
  const roleOptions = useMemo(
    () => mapRolesToOptions(response?.roles ?? []),
    [response],
  );

  const createScopeOwnDepartmentOnly =
    response?.createScopeOwnDepartmentOnly ?? false;
  const locked = createScopeOwnDepartmentOnly;
  const lockedDepartment = createScopeOwnDepartmentOnly
    ? (departmentOptions[0] ?? undefined)
    : undefined;
  const lockedRole = createScopeOwnDepartmentOnly
    ? (roleOptions[0] ?? undefined)
    : undefined;
  const statusLocked = !(response?.canUpdateStatus ?? true);
  const statusLockMessage = useMemo(() => {
    if (!response?.canUpdateStatus) {
      if (response?.isOwnAccount) {
        return translateKey(SYSTEM.user.errors.statusUpdateSelfForbidden);
      }
      if (!response?.isPermittedToUpdateStatus) {
        return translateKey(SYSTEM.user.errors.statusUpdatePermissionDenied);
      }

      return translateKey(SYSTEM.user.errors.statusUpdateLocked);
    }

    return undefined;
  }, [response]);

  const handleSubmit = async (
    data: UserFormData,
    extras?: CreateUserFormExtras,
  ) => {
    setApiError(undefined);
    setStatusWarning(undefined);

    try {
      const result = await updateUserMutation.mutateAsync({
        id: id!,
        data,
        originalStatus: initialUserFormValues?.userStatus ?? "",
        file: extras?.file,
      });

      Toast.success(translateKey(CK.updateSuccess));
      setIsFormDirty(false);

      if (result.statusUpdateApplied === false) {
        setStatusWarning(
          mapUpdateUserStatusWarningCode(result.statusWarningCode) ??
            translateKey(SYSTEM.user.errors.statusUpdateFailed),
        );
        return;
      }

      setRedirectTarget({
        path: ROUTES.system.employeeDetail.path.replace(":id", id!),
      });
    } catch (err) {
      const message = mapUpdateUserError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.system.employees.path}
        backText={MESSAGES.navigation.backToList.user}
        message={translateKey(SYSTEM.user.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(SYSTEM.user.pages.update)}
          backText={MESSAGES.navigation.backToDetail.user}
          backHref={ROUTES.system.employeeDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!response}
        emptyMessage={translateKey(SYSTEM.user.errors.notFound)}
      >
        <UserForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialUserFormValues!}
          onSubmit={handleSubmit}
          pending={updateUserMutation.isPending}
          apiError={apiError}
          statusLocked={statusLocked}
          statusLockMessage={statusLockMessage}
          statusWarning={statusWarning}
          onClearApiError={() => {
            setApiError(undefined);
            setStatusWarning(undefined);
          }}
          onDirtyChange={setIsFormDirty}
          departmentOptions={departmentOptions}
          roleOptions={roleOptions}
          locked={locked}
          lockedDepartment={lockedDepartment}
          lockedRole={lockedRole}
          imageUrl={response?.imageUrl ?? undefined}
          imageAlt={response?.fullName}
        />
      </DataState>
    </section>
  );
}
