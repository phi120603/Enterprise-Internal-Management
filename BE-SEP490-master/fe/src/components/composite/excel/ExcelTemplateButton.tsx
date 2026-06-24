import { type ExcelConfig, ExcelService } from "@/lib";
import { Button, BUTTON_RADIUS } from "../button/Button";
import styles from "./ExcelButton.module.css";
import { ICON_KEYS, Icon } from "../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type ExcelTemplateButtonProps<T> = {
  config: ExcelConfig<T>;
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function ExcelTemplateButton<T>({
  config,
  iconOnly = false,
}: ExcelTemplateButtonProps<T>) {
  return (
    <Button
      onClick={async () => {
        await ExcelService.exportTemplate(config);
      }}
      radius={BUTTON_RADIUS.full}
      icon={iconOnly}
      title={iconOnly ? translateKey(CK.downloadTemplate) : undefined}
    >
      <Icon name={ICON_KEYS.download} className={styles.buttonIcon} />
      {!iconOnly && translateKey(CK.downloadTemplate)}
    </Button>
  );
}
