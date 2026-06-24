import { Outlet, Navigate, useLocation, useNavigation } from "react-router-dom";
import clsx from "clsx";
import { useState, useEffect } from "react";
import { Navbar, Sidebar } from "../regions";
import styles from "./AppLayout.module.css";
import { useAuth } from "@/app/providers/AuthProvider";
import { sidebarConfig } from "@/data/config/sidebar.config";
import { ROUTES } from "@/data/config/routing/routes";
import {
  filterSidebarByVisibility,
  createSidebarPermPredicate,
} from "@/features/auth/utils";
import { LOADING_MODE, LoadingState } from "@/components/states/loading-state";
import { useRouteLoadingOverlay } from "@/hooks/ui/useRouteLoadingOverlay";
import { useNavigationIntentPath } from "@/utils/navigation-intent.util";
import { useScrollButtons, useTopLoadingProgress } from "@/hooks/ui";
import { ScrollTopButton } from "@/components/composite/buttons/scroll-top-button";
import { ScrollBottomButton } from "@/components/composite/buttons/scroll-bottom-button";
import { TopLoadingBar } from "@/components/composite/feedback/top-loading-bar/TopLoadingBar";
import { useMyProfile } from "@/features/account/hooks";

export function AppLayout() {
  const { user, isInitializing } = useAuth();
  const { perms } = useMyProfile();
  const shouldShowMainLoading = useRouteLoadingOverlay();
  const progress = useTopLoadingProgress();
  const location = useLocation();
  const navigation = useNavigation();
  const intentPath = useNavigationIntentPath();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const {
    ref: mainRef,
    showTop,
    showBottom,
    scrollToTop,
    scrollToBottom,
  } = useScrollButtons<HTMLElement>();
  const activePath =
    navigation.location?.pathname ?? intentPath ?? location.pathname;

  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [location.pathname]);

  if (isInitializing) {
    return null;
  }

  if (!user) {
    return <Navigate to={ROUTES.login.path} replace />;
  }

  const sidebarItems = filterSidebarByVisibility(
    sidebarConfig,
    perms ? createSidebarPermPredicate(perms) : undefined,
  );
  const displayName = user.name?.trim() || user.email?.trim() || "User";
  const avatarLabel = displayName.charAt(0).toUpperCase();

  return (
    <>
      <TopLoadingBar progress={progress} />

      <div className={styles.appLayout}>
        <div className={styles.navbarArea}>
          <Navbar
            onMenuToggle={() => setIsMobileSidebarOpen((prev) => !prev)}
            user={
              <>
                <div className={styles.navbarAvatar}>{avatarLabel}</div>
                <span className={styles.navbarUsername}>{displayName}</span>
              </>
            }
          />
        </div>

        <div className={styles.sidebarArea}>
          <Sidebar
            sidebarItems={sidebarItems}
            activePath={activePath}
            isOpen={isMobileSidebarOpen}
            onClose={() => setIsMobileSidebarOpen(false)}
          />
        </div>

        <main className={styles.mainArea} ref={mainRef}>
          <div
            aria-hidden={shouldShowMainLoading || undefined}
            className={clsx(
              styles.mainContent,
              shouldShowMainLoading && styles.mainContentHidden,
            )}
          >
            <Outlet />
          </div>
          {shouldShowMainLoading && (
            <LoadingState mode={LOADING_MODE.appArea} />
          )}
          <ScrollTopButton
            onClick={scrollToTop}
            className={clsx(
              styles.scrollTopAction,
              !showTop && styles.scrollActionHidden,
            )}
          />
          <ScrollBottomButton
            onClick={scrollToBottom}
            className={clsx(
              styles.scrollBottomAction,
              !showBottom && styles.scrollActionHidden,
            )}
          />
        </main>
      </div>
    </>
  );
}
