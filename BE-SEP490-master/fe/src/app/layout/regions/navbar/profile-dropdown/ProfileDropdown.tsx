import { useEffect, useState } from "react";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { Image, IMAGE_RADIUS, IMAGE_FIT } from "@/components/ui/image";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Dropdown } from "@/components/composite/dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_PADDINGS,
  BUTTON_RADIUS,
} from "@/components/composite/button";
import styles from "./ProfileDropdown.module.css";
import { COLOR_TOKENS } from "@/data/constants/ui/tokens";
import { ThemeToggle } from "./theme-toggle";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

/* Safety fallback (frontend only) */
const DEFAULT_AVATAR = "/images/default-avatar.jpg";

type ProfileDropdownProps = {
  avatarUrl?: string | null;
  username: string;
  buttonClassName?: string;
  avatarClassName?: string;
  onProfile?: () => void;
  onSettings?: () => void;
  onLogout?: () => void;
};

const CK = LOCALE_KEYS.common;
const ROUTES = LOCALE_KEYS.routes;
const AUTH = LOCALE_KEYS.messages.auth;

export function ProfileDropdown({
  avatarUrl,
  username,
  buttonClassName,
  avatarClassName,
  onProfile,
  onSettings,
  onLogout,
}: ProfileDropdownProps) {
  const [currentAvatar, setCurrentAvatar] = useState(
    avatarUrl || DEFAULT_AVATAR,
  );

  useEffect(() => {
    setCurrentAvatar(avatarUrl || DEFAULT_AVATAR);
  }, [avatarUrl]);

  const handleImageError = () => {
    setCurrentAvatar(DEFAULT_AVATAR);
  };

  return (
    <div className={styles.wrapper}>
      <Dropdown>
        <Dropdown.Trigger asChild>
          <Button
            icon
            variant={BUTTON_VARIANTS.ghost}
            padding={BUTTON_PADDINGS.none}
            radius={BUTTON_RADIUS.full}
            className={buttonClassName}
            aria-label={translateKey(CK.userMenu)}
            shadow={false}
          >
            <Image
              src={currentAvatar}
              alt={username}
              fit={IMAGE_FIT.cover}
              radius={IMAGE_RADIUS.full}
              aspectRatio="1 / 1"
              wrapperClassName={avatarClassName}
              onError={handleImageError}
            />
          </Button>
        </Dropdown.Trigger>

        <Dropdown.Content className={styles.content} align={DROPDOWN_ALIGN.end}>
          <div className={styles.header}>
            <Image
              src={currentAvatar}
              alt={username}
              fit={IMAGE_FIT.cover}
              radius={IMAGE_RADIUS.full}
              aspectRatio="1 / 1"
              wrapperClassName={styles.headerAvatar}
              onError={handleImageError}
            />
            <Text textSize={TEXT_SIZES.md} className={styles.username}>
              {username}
            </Text>
          </div>
          <div className={styles.actions}>
            <Dropdown.Item onSelect={onProfile} className={styles.action}>
              <span className={styles.actionIcon}>
                <Icon
                  name={ICON_KEYS.profile}
                  color={COLOR_TOKENS.profileActionIcon}
                />
              </span>
              <Text textSize={TEXT_SIZES.md} className={styles.actionLabel}>
                {translateKey(ROUTES.profile)}
              </Text>
            </Dropdown.Item>

            <Dropdown.Item onSelect={onSettings} className={styles.action}>
              <span className={styles.actionIcon}>
                <Icon
                  name={ICON_KEYS.setting}
                  color={COLOR_TOKENS.profileActionIcon}
                />
              </span>
              <Text textSize={TEXT_SIZES.md} className={styles.actionLabel}>
                {translateKey(ROUTES.setting)}
              </Text>
            </Dropdown.Item>

            <ThemeToggle />

            <Dropdown.Item onSelect={onLogout} className={styles.action}>
              <span className={styles.actionIcon}>
                <Icon
                  name={ICON_KEYS.logout}
                  color={COLOR_TOKENS.profileActionIcon}
                />
              </span>
              <Text textSize={TEXT_SIZES.md} className={styles.actionLabel}>
                {translateKey(AUTH.logoutAction)}
              </Text>
            </Dropdown.Item>
          </div>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
}
