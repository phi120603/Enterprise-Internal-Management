import { usePhaseForm } from "../../../hooks/phase";
import { type PhaseFormData, PHASE_MAX_LENGTH } from "../../../entities/phase";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { type ChangeEvent, useEffect, useState } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { formatDateISOToVN } from "@/utils";
import styles from "./PhaseForm.module.css";
import { Divider } from "@/components/ui/divider";

type PhaseFormProps = DataFormProps<PhaseFormData> & {
  onDirtyChange?: (dirty: boolean) => void;
};

const PHASE = LOCALE_KEYS.planning.phase;
const PLAN = LOCALE_KEYS.planning.plan;
const CK = LOCALE_KEYS.common;

export function PhaseForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: PhaseFormProps) {
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = usePhaseForm({ initialValues, onSubmit });
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const displayError = apiError ?? formError;

  const NAME_FIELD = "name";
  const START_DATE_FIELD = "startDate";
  const DUE_DATE_FIELD = "dueDate";

  const handleFieldChange =
    (field: keyof PhaseFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <DetailGrid>
          {form.planName && (
            <DetailField
              label={translateKey(PLAN.labels.name)}
              value={form.planName}
              span={2}
            />
          )}

          {form.planName && (
            <>
              <DetailField
                label={translateKey(PHASE.labels.planStartDate)}
                value={
                  formatDateISOToVN(form.planStartDate) || form.planStartDate
                }
              />
              <DetailField
                label={translateKey(PHASE.labels.planDueDate)}
                value={formatDateISOToVN(form.planDueDate) || form.planDueDate}
              />
            </>
          )}

          <Divider className={styles.sectionDivider} />

          <FormField
            id={NAME_FIELD}
            label={translateKey(PHASE.labels.name)}
            value={form.name}
            onChange={handleFieldChange(NAME_FIELD)}
            onBlur={handleBlur(NAME_FIELD)}
            error={touched.name ? errors.name : undefined}
            maxLength={PHASE_MAX_LENGTH.name}
            span={2}
            fullWidth
            required
          />

          <FormField
            id={START_DATE_FIELD}
            label={translateKey(PHASE.labels.startDate)}
            type="date"
            value={form.startDate}
            onChange={handleFieldChange(START_DATE_FIELD)}
            onBlur={handleBlur(START_DATE_FIELD)}
            error={touched.startDate ? errors.startDate : undefined}
            fullWidth
            required
          />

          <FormField
            id={DUE_DATE_FIELD}
            label={translateKey(PHASE.labels.dueDate)}
            type="date"
            value={form.dueDate}
            onChange={handleFieldChange(DUE_DATE_FIELD)}
            onBlur={handleBlur(DUE_DATE_FIELD)}
            error={touched.dueDate ? errors.dueDate : undefined}
            fullWidth
            required
          />
        </DetailGrid>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(PHASE.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
