import { Card } from "@/components/ui/card";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button/Button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { useExecutionSectionIconButton } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ProductivityDto } from "../../../entities/productivity";
import styles from "./ProductivityDetailCard.module.css";

type ProductivityDetailCardProps = {
  productivity: ProductivityDto;
  disabled?: boolean;
  onEdit: () => void;
};

const SK = LOCALE_KEYS.setting;
const CK = LOCALE_KEYS.common;

export function ProductivityDetailCard({
  productivity,
  disabled = false,
  onEdit,
}: ProductivityDetailCardProps) {
  const showIconButton = useExecutionSectionIconButton();

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <span className={styles.title}>
          {translateKey(SK.productivitySectionTitle)}
        </span>
        <Button
          variant={BUTTON_VARIANTS.primaryGradient}
          radius={BUTTON_RADIUS.full}
          icon={showIconButton}
          title={showIconButton ? translateKey(CK.updateAction) : undefined}
          onClick={onEdit}
          disabled={disabled}
        >
          <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
          {!showIconButton && translateKey(CK.updateAction)}
        </Button>
      </div>

      <DetailGrid>
        <DetailField
          label={translateKey(SK.productivityValue)}
          value={String(productivity.productivity)}
        />
        <DetailField
          label={translateKey(SK.productivityUnit)}
          value={productivity.unit}
        />
        <DetailField
          label={translateKey(SK.productivityWorkingHoursPerDay)}
          value={String(productivity.workingHoursPerDay)}
        />
      </DetailGrid>
    </Card>
  );
}
