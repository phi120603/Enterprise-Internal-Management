import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { UserForm } from "@/features/system/components/user";
import { useCreateUserMutation } from "@/features/system/hooks/mutation/user";
import { mapCreateUserError, mapRolesToOptions } from "@/features/system/utils";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES } from "@/types";
import styles from "./CreateUserPage.module.css";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { useUserCreateContext } from "@/features/system/hooks/user";
import { DataState } from "@/components/states/DataState";
import { DEFAULT_USER_FORM } from "@/entities/user";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

type CreateUserNavigationState = {
  backHref?: string;
  backText?: string;
  departmentCode?: string;
};

export function CreateUserPage() {
  const location = useLocation();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createUserMutation = useCreateUserMutation();

  const navigationState = (location.state ??
    null) as CreateUserNavigationState | null;
  const backHref = navigationState?.backHref ?? ROUTES.system.employees.path;
  const backText =
    navigationState?.backText ?? MESSAGES.navigation.backToList.user;
  const preselectedDepartmentCode = navigationState?.departmentCode;

  const {
    response,
    loading: contextLoading,
    error: contextError,
  } = useUserCreateContext();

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
  const lockedDepartment = createScopeOwnDepartmentOnly
    ? (departmentOptions[0] ?? undefined)
    : undefined;
  const lockedRole = createScopeOwnDepartmentOnly
    ? (roleOptions[0] ?? undefined)
    : undefined;

  const preselectedInitialValues = useMemo(
    () =>
      preselectedDepartmentCode
        ? {
            ...DEFAULT_USER_FORM,
            departmentRoles: [
              {
                departmentId: preselectedDepartmentCode,
                roleId: "",
                departmentName: "",
                roleName: "",
              },
            ],
          }
        : undefined,
    [preselectedDepartmentCode],
  );

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(SYSTEM.user.pages.create)}
          backText={backText}
          backHref={backHref}
        />
      </div>

      <DataState loading={contextLoading} error={!!contextError}>
        <UserForm
          mode={DATA_FORM_MODES.create}
          initialValues={preselectedInitialValues}
          departmentOptions={departmentOptions}
          roleOptions={roleOptions}
          locked={createScopeOwnDepartmentOnly}
          lockedDepartment={lockedDepartment}
          lockedRole={lockedRole}
          pending={createUserMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          onSubmit={async (data, extras) => {
            setApiError(undefined);

            try {
              const result = await createUserMutation.mutateAsync({
                data,
                password: extras?.password ?? "",
                createScopeOwnDepartmentOnly,
                file: extras?.file,
              });

              Toast.success(translateKey(CK.createSuccess));
              setIsFormDirty(false);
              clearFormData(LOCAL_STORAGE_KEYS.USER_FORM);
              clearFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_DEPT);
              clearFormData(LOCAL_STORAGE_KEYS.USER_FORM_PENDING_ROLE);
              setRedirectTarget({
                path: ROUTES.system.employeeDetail.to(result.id),
              });
            } catch (err) {
              setApiError(mapCreateUserError(err));
            }
          }}
        />
      </DataState>
    </section>
  );
}
