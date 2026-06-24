export const COLOR_TOKENS = {
  primary: "var(--ui-primary)",
  success: "var(--ui-success)",
  danger: "var(--ui-danger)",
  warning: "var(--ui-warning)",
  muted: "var(--ui-text-muted)",

  themeIcon: "var(--ui-theme-icon)",
  sidebarIcon: "var(--ui-sidebar-icon)",
  profileActionIcon: "var(--ui-profile-action-icon)",
  showHidePasswordIcon: "var(--ui-show-hide-password-icon)",
} as const;

export type ColorToken = keyof typeof COLOR_TOKENS;
