import { type ChangeEvent, useEffect, useState } from "react";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import {
  FormField,
  INPUT_FORMATS,
} from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { Divider } from "@/components/ui/divider";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type CreateFormProps } from "@/types";
import {
  EXECUTION_MAX_LENGTH,
  type ExecutionFormData,
} from "../../../../entities/execution";
import { useExecutionForm } from "../../../../hooks/execution/useExecutionForm";
import { formatDateISOToVN } from "@/utils";
import styles from "./ExecutionForm.module.css";

type ExecutionFormProps = CreateFormProps<ExecutionFormData> & {
  minStartDate?: string;
  minProgress?: number;
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const TASK = LOCALE_KEYS.planning.task;
const EXECUTION = LOCALE_KEYS.planning.execution;

export function ExecutionForm({
  mode: _mode,
  initialValues,
  minStartDate,
  minProgress,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: ExecutionFormProps) {
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useExecutionForm({
    initialValues,
    onSubmit,
    minStartDate,
    minProgress,
  });
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const displayError = apiError ?? formError;

  const NAME_FIELD = "name";
  const PROGRESS_FIELD = "progress";
  const START_DATE_FIELD = "startDate";
  const DUE_DATE_FIELD = "dueDate";
  const NOTE_FIELD = "note";

  const handleFieldChange =
    (field: keyof ExecutionFormData) =>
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
          {form.taskName && (
            <DetailField
              label={translateKey(TASK.labels.name)}
              value={form.taskName}
              span={2}
            />
          )}

          {form.taskName && (
            <>
              <DetailField
                label={translateKey(EXECUTION.labels.taskStartDate)}
                value={
                  formatDateISOToVN(form.taskStartDate) || form.taskStartDate
                }
              />
              <DetailField
                label={translateKey(EXECUTION.labels.taskDueDate)}
                value={formatDateISOToVN(form.taskDueDate) || form.taskDueDate}
              />
              {minProgress != null && (
                <DetailField
                  label={translateKey(EXECUTION.labels.taskProgress)}
                  value={`${minProgress}%`}
                  span={2}
                />
              )}
            </>
          )}

          <Divider className={styles.sectionDivider} />

          <FormField
            id={NAME_FIELD}
            label={translateKey(EXECUTION.labels.name)}
            value={form.name}
            onChange={handleFieldChange(NAME_FIELD)}
            onBlur={handleBlur(NAME_FIELD)}
            error={touched.name ? errors.name : undefined}
            maxLength={EXECUTION_MAX_LENGTH.name}
            span={2}
            fullWidth
          />
        </DetailGrid>

        <DetailGrid>
          <FormField
            id={PROGRESS_FIELD}
            label={translateKey(EXECUTION.labels.progress)}
            type="number"
            format={INPUT_FORMATS.percentage}
            min={0}
            max={100}
            step="any"
            value={form.progress}
            onChange={handleFieldChange(PROGRESS_FIELD)}
            onBlur={handleBlur(PROGRESS_FIELD)}
            error={touched.progress ? errors.progress : undefined}
            fullWidth
          />
        </DetailGrid>

        <DetailGrid>
          <FormField
            id={START_DATE_FIELD}
            label={translateKey(EXECUTION.labels.startDate)}
            type="date"
            value={form.startDate}
            onChange={handleFieldChange(START_DATE_FIELD)}
            onBlur={handleBlur(START_DATE_FIELD)}
            error={touched.startDate ? errors.startDate : undefined}
            fullWidth
          />

          <FormField
            id={DUE_DATE_FIELD}
            label={translateKey(EXECUTION.labels.dueDate)}
            type="date"
            value={form.dueDate}
            onChange={handleFieldChange(DUE_DATE_FIELD)}
            onBlur={handleBlur(DUE_DATE_FIELD)}
            error={touched.dueDate ? errors.dueDate : undefined}
            fullWidth
          />

          <RichTextareaFormField
            id={NOTE_FIELD}
            label={translateKey(CK.notes)}
            value={form.note}
            onChange={(value) => {
              if (apiError) onClearApiError?.();
              markDirty();
              handleChange(NOTE_FIELD)({
                target: { value },
              } as ChangeEvent<HTMLTextAreaElement>);
            }}
            onBlur={() => handleBlur(NOTE_FIELD)()}
            maxLength={EXECUTION_MAX_LENGTH.note}
            span={2}
            fullWidth
          />
        </DetailGrid>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {translateKey(EXECUTION.pages.create)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
