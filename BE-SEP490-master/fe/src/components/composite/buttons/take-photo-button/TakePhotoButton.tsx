import styles from "./TakePhotoButton.module.css";
import { Button, BUTTON_VARIANTS, BUTTON_RADIUS } from "../../button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type TakePhotoButtonProps = {
  onClick: () => void;
  label?: string;
  iconOnly?: boolean;
  className?: string;
};

export function TakePhotoButton({
  onClick,
  label = translateKey(LOCALE_KEYS.common.camera.uploadImage),
  iconOnly = false,
  className,
}: TakePhotoButtonProps) {
  return (
    <Button
      type="button"
      variant={BUTTON_VARIANTS.primary}
      radius={BUTTON_RADIUS.full}
      onClick={onClick}
      icon={iconOnly}
      title={iconOnly ? label : undefined}
      className={className}
    >
      <Icon name={ICON_KEYS.uploadImage} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Button>
  );
}
