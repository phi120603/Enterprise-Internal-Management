import styles from "./DepartmentForm.module.css";
import { useDepartmentForm } from "../../../hooks/department";
import {
  type DepartmentFormData,
  DEPARTMENT_MAX_LENGTH,
  DEPARTMENT_STATUS,
  DEPARTMENT_UI_STATUS,
} from "@/entities/department";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field/SelectFormField";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { useEffect, useState, type ChangeEvent } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type DataFormProps, DATA_FORM_MODES } from "@/types";

type DepartmentFormProps = DataFormProps<DepartmentFormData> & {
  statusLocked?: boolean;
  statusLockMessage?: string;
  statusWarning?: string;
  onDirtyChange?: (isDirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const DK = LOCALE_KEYS.system.department;

const STATUS_OPTIONS = [
  { value: DEPARTMENT_STATUS.active, label: DEPARTMENT_UI_STATUS.active },
  { value: DEPARTMENT_STATUS.closed, label: DEPARTMENT_UI_STATUS.closed },
];

export function DepartmentForm({
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  mode = DATA_FORM_MODES.update,
  statusLocked = false,
  statusLockMessage,
  statusWarning,
  onDirtyChange,
}: DepartmentFormProps) {
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useDepartmentForm({
    initialValues,
    onSubmit,
    mode,
  });

  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  function makeChangeHandler(field: keyof DepartmentFormData) {
    return (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };
  }

  const displayError = apiError ?? formError;

  const DESCRIPTION_FIELD = "description";

  function handleDescriptionChange(value: string) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(DESCRIPTION_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLInputElement>);
  }

  const selectedStatus =
    STATUS_OPTIONS.find((opt) => opt.value === form.status) ?? null;

  function handleStatusChange(option: { value: string; label: string } | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange("status")({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      {statusWarning && (
        <Alert variant={ALERT_VARIANTS.warning}>{statusWarning}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Card>
          <DetailGrid>
            <FormField
              id="name"
              label={translateKey(DK.labels.name)}
              value={form.name}
              onChange={makeChangeHandler("name")}
              onBlur={handleBlur("name")}
              error={touched.name ? errors.name : undefined}
              maxLength={DEPARTMENT_MAX_LENGTH.name}
              span={2}
            />

            {mode === DATA_FORM_MODES.create && (
              <FormField
                id="code"
                label={translateKey(DK.labels.code)}
                value={form.code}
                onChange={makeChangeHandler("code")}
                onBlur={handleBlur("code")}
                error={touched.code ? errors.code : undefined}
                maxLength={DEPARTMENT_MAX_LENGTH.code}
                span={2}
              />
            )}

            {mode === DATA_FORM_MODES.update && (
              <>
                <SelectFormField
                  id="status"
                  label={translateKey(DK.labels.status)}
                  options={STATUS_OPTIONS}
                  value={selectedStatus}
                  onChange={statusLocked ? undefined : handleStatusChange}
                  selectProps={{ isDisabled: statusLocked }}
                  span={2}
                />
                {statusLockMessage && (
                  <Alert variant={ALERT_VARIANTS.warning}>
                    {statusLockMessage}
                  </Alert>
                )}
              </>
            )}

            <RichTextareaFormField
              id={DESCRIPTION_FIELD}
              label={translateKey(DK.labels.description)}
              value={form.description}
              onChange={handleDescriptionChange}
              onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
              error={touched.description ? errors.description : undefined}
              maxLength={DEPARTMENT_MAX_LENGTH.description}
              span={2}
              toolbarWrap={true}
              fullWidth
            />
          </DetailGrid>
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(DK.pages.create)
              : translateKey(CK.save)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
