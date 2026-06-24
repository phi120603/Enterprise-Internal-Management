import styles from "./WarehouseForm.module.css";
import { useWarehouseForm } from "../../../hooks/warehouse";
import {
  type WarehouseFormData,
  WAREHOUSE_MAX_LENGTH,
} from "@/entities/warehouse";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { useEffect, useState, type ChangeEvent } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type WarehouseFormProps = DataFormProps<WarehouseFormData> & {
  onDirtyChange?: (isDirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

export function WarehouseForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: WarehouseFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useWarehouseForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) {
      setIsDirty(true);
    }
  }

  const NAME_FIELD = "name" as const;
  const DESCRIPTION_FIELD = "description" as const;

  const handleFieldChange =
    (field: keyof WarehouseFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  function handleDescriptionChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(DESCRIPTION_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Card height={CARD_HEIGHT.full}>
          <DetailGrid>
            <FormField
              id={NAME_FIELD}
              label={translateKey(INV.warehouse.labels.name)}
              value={form.name}
              onChange={handleFieldChange(NAME_FIELD)}
              onBlur={handleBlur(NAME_FIELD)}
              error={touched.name ? errors.name : undefined}
              maxLength={WAREHOUSE_MAX_LENGTH.name}
              span={2}
              fullWidth
              required
            />

            <RichTextareaFormField
              id={DESCRIPTION_FIELD}
              label={translateKey(INV.warehouse.labels.description)}
              value={form.description}
              onChange={handleDescriptionChange}
              onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
              error={touched.description ? errors.description : undefined}
              maxLength={WAREHOUSE_MAX_LENGTH.description}
              span={2}
            />
          </DetailGrid>
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(INV.warehouse.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
