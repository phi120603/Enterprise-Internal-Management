import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { DataState } from "@/components/states/DataState";
import { MESSAGES } from "@/data/constants/messages";
import { ROUTES } from "@/data/config/routing/routes";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { useMyProfile } from "@/features/account/hooks";
import { useIconButton } from "@/hooks/ui";
import { mapUserDetailDomainToUi } from "@/entities/user";
import { useMemo } from "react";
import { UserInfoCard } from "@/components/domain/user/user-info-card";
import { UserDeptCard } from "@/components/domain/user/user-dept-card";
import { UserImageCard } from "@/components/domain/user/user-image-card";
import axios from "axios";
import styles from "./ProfileDetailPage.module.css";

const CK = LOCALE_KEYS.common;
const RK = LOCALE_KEYS.routes;

function resolveApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) return translateKey(CK.unexpectedError);

  const payload = error.response?.data;
  if (typeof payload === "string" && payload.trim()) return payload;
  if (payload && typeof payload === "object") {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return (error as Error).message || translateKey(CK.unexpectedError);
}

export function ProfileDetailPage() {
  const { profile, loading, error } = useMyProfile();
  const showIconButton = useIconButton();

  const profileUi = useMemo(
    () => (profile ? mapUserDetailDomainToUi(profile) : undefined),
    [profile],
  );

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RK.profile)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton to={ROUTES.setting.path} />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton to={ROUTES.setting.path} iconOnly />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={error ? resolveApiErrorMessage(error) : undefined}
      >
        {profileUi && (
          <>
            <SplitRow>
              <SplitLeft>
                <UserInfoCard userUi={profileUi} />
              </SplitLeft>

              <SplitRight>
                <UserImageCard userUi={profileUi} />
              </SplitRight>
            </SplitRow>

            <SplitRow>
              <SplitLeft>
                <UserDeptCard userUi={profileUi} />
              </SplitLeft>
            </SplitRow>
          </>
        )}
      </DataState>
    </section>
  );
}
