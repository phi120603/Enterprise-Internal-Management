import { BUTTON_RADIUS } from "@/components/composite/button";
import { Dropdown } from "@/components/composite/dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Badge, BADGE_VARIANTS, BADGE_SIZES } from "@/components/ui/badge";
import { Heading } from "@/components/typography/heading";
import {
  Text,
  TEXT_SIZES,
  TEXT_WEIGHTS,
  TEXT_TONES,
} from "@/components/typography/text";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import styles from "./NotificationDropdown.module.css";
import clsx from "clsx";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;

type NotificationItem = {
  id: string;
  title: string;
  description?: string;
  onSelect?: () => void;
};

type NotificationDropdownProps = {
  items?: NotificationItem[];
  unreadCount?: number;
  buttonClassName?: string;
  iconClassName?: string;
  contentClassName?: string;
};

export function NotificationDropdown({
  items = [],
  unreadCount = 0,
  buttonClassName,
  iconClassName,
  contentClassName,
}: NotificationDropdownProps) {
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
            <Heading level={2} weight={TEXT_WEIGHTS.semibold}>
              {translateKey(CK.notifications)}
            </Heading>
          </div>

          {/* Content */}
          {items.length === 0 ? (
            <div className={styles.empty}>
              <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
                {translateKey(CK.noNotifications)}
              </Text>
            </div>
          ) : (
            items.map((item) => (
              <Dropdown.Item
                key={item.id}
                onSelect={item.onSelect}
                className={styles.item}
              >
                <Heading
                  level={6}
                  weight={TEXT_WEIGHTS.medium}
                  className={styles.itemTitle}
                  truncate
                >
                  {item.title}
                </Heading>

                {item.description && (
                  <Text
                    textSize={TEXT_SIZES.sm}
                    tone={TEXT_TONES.muted}
                    clamp={2}
                    className={styles.itemDescription}
                  >
                    {item.description}
                  </Text>
                )}
              </Dropdown.Item>
            ))
          )}
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
