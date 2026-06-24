import { type ChangeEvent, useEffect, useState } from "react";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { Divider } from "@/components/ui/divider";
import { Heading } from "@/components/typography/heading";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES, type DataFormMode } from "@/types";
import {
  type TaskFormData,
  TASK_MAX_LENGTH,
  TASK_TYPE_OPTIONS,
} from "../../../../entities/task";
import { PRODUCTIVITY_MAX_LENGTH } from "../../../../entities/productivity";
import { useTaskForm } from "../../../../hooks/task/useTaskForm";
import { formatDateISOToVN } from "@/utils";
import styles from "./TaskForm.module.css";

type TaskFormProps = {
  mode?: DataFormMode;
  initialValues?: TaskFormData;
  onSubmit: (data: TaskFormData) => Promise<void> | void;
  pending?: boolean;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  showProductivitySection?: boolean;
  assigneeOptions?: SelectOption<string>[];
};

const CK = LOCALE_KEYS.common;
const TASK = LOCALE_KEYS.planning.task;
const PHASE_LABELS = LOCALE_KEYS.planning.phase.labels;
const SK = LOCALE_KEYS.setting;

const TASK_TYPE_SELECT_OPTIONS: SelectOption<string>[] = TASK_TYPE_OPTIONS.map(
  (option) => ({ value: option.value, label: option.label }),
);

export function TaskForm({
  mode = DATA_FORM_MODES.create,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
  showProductivitySection = true,
  assigneeOptions = [],
}: TaskFormProps) {
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useTaskForm({
    initialValues,
    onSubmit,
    validateProductivity: showProductivitySection,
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
  const TASK_TYPE_FIELD = "taskType";
  const START_DATE_FIELD = "startDate";
  const DUE_DATE_FIELD = "dueDate";
  const PLANNED_VALUE_FIELD = "plannedValue";
  const PLANNED_QUANTITY_FIELD = "plannedQuantity";
  const NOTE_FIELD = "note";
  const PRODUCTIVITY_FIELD = "productivity";
  const UNIT_FIELD = "unit";
  const WORKING_HOURS_FIELD = "workingHoursPerDay";
  const ASSIGNEES_FIELD = "assignees";

  const handleFieldChange =
    (field: keyof TaskFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  const selectedTaskType =
    TASK_TYPE_SELECT_OPTIONS.find((option) => option.value === form.taskType) ??
    null;
  const selectedAssignees = assigneeOptions.filter((option) =>
    form.assignees.includes(option.value),
  );

  const isEffort = form.taskType === "EFFORT";
  const isQuantity = form.taskType === "QUANTITY";

  return (
    <>
      {displayError && (
        <div role="alert" style={{ color: "var(--status-danger)" }}>
          {displayError}
        </div>
      )}
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <DetailGrid>
          {form.phaseName && (
            <DetailField
              label={translateKey(PHASE_LABELS.name)}
              value={form.phaseName}
              span={2}
            />
          )}

          {form.phaseName && (
            <>
              <DetailField
                label={translateKey(TASK.labels.phaseStartDate)}
                value={
                  formatDateISOToVN(form.phaseStartDate) || form.phaseStartDate
                }
              />
              <DetailField
                label={translateKey(TASK.labels.phaseDueDate)}
                value={
                  formatDateISOToVN(form.phaseDueDate) || form.phaseDueDate
                }
              />
            </>
          )}

          <Divider className={styles.sectionDivider} />

          <FormField
            id={NAME_FIELD}
            label={translateKey(TASK.labels.name)}
            value={form.name}
            onChange={handleFieldChange(NAME_FIELD)}
            onBlur={handleBlur(NAME_FIELD)}
            error={touched.name ? errors.name : undefined}
            maxLength={TASK_MAX_LENGTH.name}
            span={2}
            fullWidth
            required
          />

          <SelectFormField<string>
            id={TASK_TYPE_FIELD}
            label={translateKey(TASK.labels.type)}
            options={TASK_TYPE_SELECT_OPTIONS}
            value={selectedTaskType}
            onChange={() => {}}
            error={touched.taskType ? errors.taskType : undefined}
            fullWidth
            required
            selectProps={{ isDisabled: true }}
          />

          {!isQuantity && (
            <div>
              <FormField
                id={PLANNED_VALUE_FIELD}
                label={translateKey(TASK.labels.plannedValue)}
                type="number"
                min={0}
                step="any"
                value={form.plannedValue}
                onChange={handleFieldChange(PLANNED_VALUE_FIELD)}
                onBlur={handleBlur(PLANNED_VALUE_FIELD)}
                error={touched.plannedValue ? errors.plannedValue : undefined}
                fullWidth
                required
              />
            </div>
          )}

          {!isEffort && (
            <FormField
              id={PLANNED_QUANTITY_FIELD}
              label={translateKey(TASK.labels.plannedQuantity)}
              type="number"
              min={0}
              step="any"
              value={form.plannedQuantity}
              onChange={handleFieldChange(PLANNED_QUANTITY_FIELD)}
              onBlur={handleBlur(PLANNED_QUANTITY_FIELD)}
              error={
                touched.plannedQuantity ? errors.plannedQuantity : undefined
              }
              fullWidth
              required
            />
          )}

          <FormField
            id={START_DATE_FIELD}
            label={translateKey(TASK.labels.startDate)}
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
            label={translateKey(TASK.labels.dueDate)}
            type="date"
            value={form.dueDate}
            onChange={handleFieldChange(DUE_DATE_FIELD)}
            onBlur={handleBlur(DUE_DATE_FIELD)}
            error={touched.dueDate ? errors.dueDate : undefined}
            fullWidth
            required
          />

          <SelectFormField<string, true>
            id={ASSIGNEES_FIELD}
            label={translateKey(TASK.labels.assignees)}
            options={assigneeOptions}
            value={selectedAssignees}
            isMulti
            onChange={(value) => {
              if (apiError) onClearApiError?.();
              markDirty();

              const assigneeIds =
                (value as SelectOption<string>[] | null)?.map(
                  (option) => option.value,
                ) ?? [];

              handleChange(ASSIGNEES_FIELD)({
                target: { value: assigneeIds },
              } as unknown as ChangeEvent<HTMLSelectElement>);
            }}
            error={touched.assignees ? errors.assignees : undefined}
            selectProps={{
              onBlur: handleBlur(ASSIGNEES_FIELD),
            }}
            fullWidth
            span={2}
            required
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
            error={touched.note ? errors.note : undefined}
            maxLength={TASK_MAX_LENGTH.note}
            span={2}
            fullWidth
            required
          />
        </DetailGrid>

        {showProductivitySection && (
          <>
            <Divider />

            <Heading level={3}>
              {translateKey(SK.productivitySectionTitle)}
            </Heading>

            <DetailGrid>
              <FormField
                id={PRODUCTIVITY_FIELD}
                label={translateKey(SK.productivityValue)}
                type="number"
                min={0}
                step="any"
                value={form.productivity}
                onChange={handleFieldChange(PRODUCTIVITY_FIELD)}
                onBlur={handleBlur(PRODUCTIVITY_FIELD)}
                error={touched.productivity ? errors.productivity : undefined}
                fullWidth
                required
              />

              <FormField
                id={UNIT_FIELD}
                label={translateKey(SK.productivityUnit)}
                value={form.unit}
                onChange={handleFieldChange(UNIT_FIELD)}
                onBlur={handleBlur(UNIT_FIELD)}
                error={touched.unit ? errors.unit : undefined}
                maxLength={PRODUCTIVITY_MAX_LENGTH.unit}
                fullWidth
                required
              />

              <FormField
                id={WORKING_HOURS_FIELD}
                label={translateKey(SK.productivityWorkingHoursPerDay)}
                type="number"
                min={0}
                max={24}
                step="any"
                value={form.workingHoursPerDay}
                onChange={handleFieldChange(WORKING_HOURS_FIELD)}
                onBlur={handleBlur(WORKING_HOURS_FIELD)}
                error={
                  touched.workingHoursPerDay
                    ? errors.workingHoursPerDay
                    : undefined
                }
                fullWidth
                required
              />
            </DetailGrid>
          </>
        )}

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(TASK.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
