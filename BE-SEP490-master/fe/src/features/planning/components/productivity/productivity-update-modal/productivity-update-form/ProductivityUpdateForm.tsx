import { type ChangeEvent, useEffect } from "react";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  PRODUCTIVITY_MAX_LENGTH,
  type ProductivityFormData,
} from "../../../../entities/productivity";
import { useProductivityForm } from "../../../../hooks/productivity";
import styles from "./ProductivityUpdateForm.module.css";

type ProductivityUpdateFormProps = {
  initialValues: ProductivityFormData;
  onSubmit: (data: ProductivityFormData) => Promise<void> | void;
  pending?: boolean;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const SK = LOCALE_KEYS.setting;

export function ProductivityUpdateForm({
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: ProductivityUpdateFormProps) {
  const {
    draft,
    errors,
    touched,
    isDirty,
    updateField,
    handleBlur,
    validate,
    initialize,
  } = useProductivityForm();

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  // Initialize on mount with provided values
  if (draft.productivity === "" && initialValues.productivity !== "") {
    initialize(initialValues);
  }

  const displayError = apiError;

  function handleChange(field: keyof ProductivityFormData) {
    return (e: ChangeEvent<HTMLInputElement>) => {
      if (apiError) onClearApiError?.();
      updateField(field, e.target.value);
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(draft);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <DetailGrid>
          <FormField
            id="productivity-value"
            label={translateKey(SK.productivityValue)}
            type="number"
            min="0"
            step="any"
            value={draft.productivity}
            error={touched.productivity ? errors.productivity : undefined}
            onChange={handleChange("productivity")}
            onBlur={handleBlur("productivity")}
            fullWidth
            required
          />

          <FormField
            id="productivity-unit"
            label={translateKey(SK.productivityUnit)}
            value={draft.unit}
            error={touched.unit ? errors.unit : undefined}
            onChange={handleChange("unit")}
            onBlur={handleBlur("unit")}
            maxLength={PRODUCTIVITY_MAX_LENGTH.unit}
            fullWidth
            required
          />

          <FormField
            id="productivity-hours"
            label={translateKey(SK.productivityWorkingHoursPerDay)}
            type="number"
            min="0"
            max="24"
            step="any"
            value={draft.workingHoursPerDay}
            error={
              touched.workingHoursPerDay ? errors.workingHoursPerDay : undefined
            }
            onChange={handleChange("workingHoursPerDay")}
            onBlur={handleBlur("workingHoursPerDay")}
            fullWidth
            required
          />
        </DetailGrid>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
