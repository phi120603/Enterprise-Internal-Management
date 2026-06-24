import clsx from "clsx";
import {
  BUTTON_RADIUS,
  Button,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Card } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatDateTimeISOToVN } from "@/utils/date.util";
import { type NotificationTableUi } from "../../entities/notification";
import styles from "./NotificationCard.module.css";

const CK = LOCALE_KEYS.common;

type NotificationCardProps = {
  notification: NotificationTableUi;
  onMarkAsRead?: (id: string) => void;
  loading?: boolean;
};

export function NotificationCard({
  notification,
  onMarkAsRead,
  loading = false,
}: NotificationCardProps) {
  return (
    <Card
      title={notification.title}
      headingLevel={6}
      className={clsx(!notification.isRead && styles.unread)}
    >
      <Divider className={styles.divider} />

      {notification.detail && (
        <Text
          textSize={TEXT_SIZES.sm}
          tone={TEXT_TONES.muted}
          className={styles.detail}
        >
          {notification.detail}
        </Text>
      )}

      <div className={styles.footer}>
        <Text textSize={TEXT_SIZES.xs} tone={TEXT_TONES.muted}>
          {formatDateTimeISOToVN(notification.createdAt)}
        </Text>

        {!notification.isRead && onMarkAsRead && (
          <Button
            variant={BUTTON_VARIANTS.ghost}
            radius={BUTTON_RADIUS.md}
            shadow={false}
            disabled={loading}
            onClick={() => onMarkAsRead(notification.id)}
            className={styles.markAsReadButton}
          >
            {translateKey(CK.markAsRead)}
          </Button>
        )}
      </div>
    </Card>
  );
}
