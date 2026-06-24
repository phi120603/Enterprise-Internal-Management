import { type ReactNode } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import clsx from "clsx";
import styles from "./Navbar.module.css";

import { NavbarLogo } from "./navbar-logo";
import { NavbarMenuToggle } from "./navbar-menu-toggle";
import { NavbarThemeToggle } from "./navbar-theme-toggle";
import { ProfileDropdown } from "./profile-dropdown";
import { NotificationDropdown } from "./notification-dropdown";
import { useAuth, useGlobalModal } from "../../../providers";
import { useMyProfile } from "@/features/account/hooks";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  useNotificationList,
  useMarkAllAsReadMutation,
} from "@/features/account/hooks";

type NavbarProps = {
  actions?: ReactNode;
  user?: ReactNode;
  className?: string;
  onMenuToggle?: () => void;
};

//export function Navbar({ actions, user, className }: NavbarProps) {
const Navbar = React.memo(function Navbar({
  actions,
  className,
  onMenuToggle,
}: NavbarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { profile } = useMyProfile();
  const { openConfirmModalAsync } = useGlobalModal();

  const { notifications, unreadCount } = useNotificationList();
  const { mutate: markAllAsRead } = useMarkAllAsReadMutation();

  const onProfile = () => {
    navigate(ROUTES.profile.path);
  };

  const onSettings = () => {
    navigate(ROUTES.setting.path);
  };

  const handleLogout = async () => {
    const confirmed = await openConfirmModalAsync({
      title: MESSAGES.auth.logoutConfirmTitle,
      message: MESSAGES.auth.logoutConfirmMessage,
      confirmLabel: MESSAGES.auth.logoutAction,
    });

    if (!confirmed) {
      return;
    }

    logout();
  };

  const onLogout = () => {
    void handleLogout();
  };

  return (
    <header className={clsx(styles.root, className)}>
      <div className={styles.menuArea}>
        <NavbarMenuToggle onToggle={onMenuToggle} iconClassName={styles.icon} />
      </div>

      <div className={styles.left}>
        <NavbarLogo alt="Logo" />
      </div>

      <div className={styles.right}>
        <div className={styles.actions}>
          <div className={styles.themeToggle}>
            <NavbarThemeToggle
              buttonClassName={styles.iconButton}
              iconClassName={styles.icon}
            />
          </div>

          <NotificationDropdown
            notifications={notifications}
            unreadCount={unreadCount}
            buttonClassName={styles.iconButton}
            iconClassName={styles.icon}
            onMarkAllAsRead={() => markAllAsRead()}
          />

          {actions}
        </div>

        <div className={styles.profile}>
          <ProfileDropdown
            avatarUrl={profile?.imageUrl || null}
            username={profile?.userName ?? user?.userName ?? ""}
            buttonClassName={styles.iconButton}
            avatarClassName={styles.profileAvatar}
            onProfile={onProfile}
            onSettings={onSettings}
            onLogout={onLogout}
          />
        </div>
      </div>
    </header>
  );
});

export { Navbar };
