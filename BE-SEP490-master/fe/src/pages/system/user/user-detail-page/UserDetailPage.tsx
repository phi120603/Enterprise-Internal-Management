import { useLocation, useParams } from "react-router-dom";
import { useUserDetail } from "@/features/system/hooks/user";
import { UserDetail } from "@/features/system/components/user";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./UserDetailPage.module.css";
import { mapUserDetailError } from "@/features/system/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapUserDetailDomainToUi } from "@/entities/user";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const SYSTEM = LOCALE_KEYS.system;

type UserDetailNavigationState = {
  backHref?: string;
  backText?: string;
};

export function UserDetailPage() {
  const location = useLocation();
  const { id } = useParams<{ id: string }>();

  const navigationState = (location.state ??
    null) as UserDetailNavigationState | null;
  const backHref = navigationState?.backHref || ROUTES.system.employees.path;
  const backText =
    navigationState?.backText || MESSAGES.navigation.backToList.user;

  const { response, loading, error } = useUserDetail({ id: id ?? "" });
  const user = response?.user ?? null;
  const perms = response?.perms ?? null;
  const errorMessage = error ? mapUserDetailError(error) : undefined;
  const userUi = useMemo(
    () => (user ? mapUserDetailDomainToUi(user) : undefined),
    [user],
  );
  const showIconButton = useIconButton();
  const canUpdate = perms?.canUpdate !== false;

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(SYSTEM.user.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(SYSTEM.user.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.system.updateEmployee.path.replace(":id", id)}
                disabled={!canUpdate}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.system.updateEmployee.path.replace(":id", id)}
                  disabled={!canUpdate}
                  iconOnly
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!user}
        emptyMessage={translateKey(SYSTEM.user.errors.notFound)}
      >
        <UserDetail userUi={userUi!} />
      </DataState>
    </section>
  );
}
