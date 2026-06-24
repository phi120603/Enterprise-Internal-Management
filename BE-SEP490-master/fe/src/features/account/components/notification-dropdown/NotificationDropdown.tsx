import clsx from "clsx";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { sessionStorage } from "@/utils/local-storage";
import {
  BUTTON_RADIUS,
  Button,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Dropdown, DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Badge, BADGE_VARIANTS, BADGE_SIZES } from "@/components/ui/badge";
import { Divider } from "@/components/ui/divider";
import { Heading } from "@/components/typography/heading";
import {
  Text,
  TEXT_SIZES,
  TEXT_WEIGHTS,
  TEXT_TONES,
} from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";
import { type NotificationTableUi } from "../../entities/notification";
import styles from "./NotificationDropdown.module.css";

const CK = LOCALE_KEYS.common;
const NOTIFICATION_REFERRER_KEY = "notificationReferrer";

type NotificationDropdownProps = {
  notifications?: NotificationTableUi[];
  unreadCount?: number;
  buttonClassName?: string;
  iconClassName?: string;
  contentClassName?: string;
  onMarkAllAsRead?: () => void;
};

export function NotificationDropdown({
  notifications = [],
  unreadCount = 0,
  buttonClassName,
  iconClassName,
  contentClassName,
  onMarkAllAsRead,
}: NotificationDropdownProps) {
  const navigate = useNavigate();
  const location = useLocation();

  function saveNotificationReferrer() {
    const path = `${location.pathname}${location.search}${location.hash}`;

    if (location.pathname === ROUTES.notifications.path) {
      return;
    }

    sessionStorage.set(NOTIFICATION_REFERRER_KEY, {
      path,
      createdAt: Date.now(),
    });
  }

  function handleSelectItem(item: NotificationTableUi) {
    saveNotificationReferrer();
    const base = ROUTES.notifications.path;
    if (!item.isRead) {
      navigate(`${base}?isRead=false#${item.id}`);
    } else {
      navigate(`${base}#${item.id}`);
    }
  }
  return (
    <div className={styles.wrapper}>
      <Dropdown>
        <Dropdown.Trigger asChild>
          <Button
            icon
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.full}
            className={clsx(styles.trigger, buttonClassName)}
            aria-label={translateKey(CK.notifications)}
            shadow={false}
          >
            <div className={styles.iconWrapper}>
              <Icon name={ICON_KEYS.notification} className={iconClassName} />

              {unreadCount > 0 && (
                <Badge
                  variant={BADGE_VARIANTS.danger}
                  size={BADGE_SIZES.sm}
                  circle
                  className={styles.badge}
                >
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Badge>
              )}
            </div>
          </Button>
        </Dropdown.Trigger>

        <Dropdown.Content
          align={DROPDOWN_ALIGN.end}
          className={clsx(styles.content, contentClassName)}
        >
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerRow}>
              <Heading level={2} weight={TEXT_WEIGHTS.semibold}>
                {translateKey(CK.notifications)}
              </Heading>

              {unreadCount > 0 && onMarkAllAsRead && (
                <Button
                  variant={BUTTON_VARIANTS.ghost}
                  shadow={false}
                  className={styles.markAllButton}
                  onClick={onMarkAllAsRead}
                >
                  <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
                    {translateKey(CK.markAllAsRead)}
                  </Text>
                </Button>
              )}
            </div>
          </div>

          {/* Content */}
          {notifications.length === 0 ? (
            <div className={styles.empty}>
              <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
                {translateKey(CK.noNotifications)}
              </Text>
            </div>
          ) : (
            notifications.map((item) => (
              <Dropdown.Item
                key={item.id}
                onSelect={() => handleSelectItem(item)}
                className={clsx(styles.item, !item.isRead && styles.unread)}
              >
                <Heading
                  level={6}
                  weight={
                    item.isRead ? TEXT_WEIGHTS.medium : TEXT_WEIGHTS.semibold
                  }
                  className={styles.itemTitle}
                  truncate
                >
                  {item.title}
                </Heading>

                {item.detail && (
                  <Text
                    textSize={TEXT_SIZES.sm}
                    tone={TEXT_TONES.muted}
                    clamp={2}
                    className={styles.itemDescription}
                  >
                    {item.detail}
                  </Text>
                )}
              </Dropdown.Item>
            ))
          )}

          {/* Footer */}
          <Divider className={styles.footerDivider} />
          <div className={styles.footer}>
            <Link
              to={ROUTES.notifications.path}
              className={styles.viewAllLink}
              onClick={saveNotificationReferrer}
            >
              <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
                {translateKey(CK.viewAllNotifications)}
              </Text>
            </Link>
          </div>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
