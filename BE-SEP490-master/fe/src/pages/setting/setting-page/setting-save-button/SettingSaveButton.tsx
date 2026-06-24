import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib/i18n";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
} from "@/components/composite/button";

const CK = LOCALE_KEYS.common;

type SettingSaveButtonProps = {
  onClick: () => void;
  loading?: boolean;
};

export function SettingSaveButton({
  onClick,
  loading = false,
}: SettingSaveButtonProps) {
  return (
    <Button
      type="button"
      variant={BUTTON_VARIANTS.success}
      radius={BUTTON_RADIUS.full}
      loading={loading}
      onClick={onClick}
    >
      {translateKey(CK.saveChanges)}
    </Button>
  );
}
