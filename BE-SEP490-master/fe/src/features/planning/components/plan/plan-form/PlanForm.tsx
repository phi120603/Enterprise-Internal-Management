import styles from "./PlanForm.module.css";
import { usePlanForm } from "../../../hooks/plan";
import {
  type PlanFormData,
  PLAN_MAX_LENGTH,
  PLAN_TYPE,
  PLAN_TYPE_DOMAIN_TO_UI,
} from "../../../entities/plan";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid, DetailField } from "@/components/composite/detail";

import { FormField } from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type ChangeEvent, useEffect, useState } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatDateISOToVN, validationMessage } from "@/utils";
import { Divider } from "@/components/ui/divider";

type SelectOption = {
  value: string;
  label: string;
  startDate?: string;
  dueDate?: string;
};

type PlanFormProps = DataFormProps<PlanFormData> & {
  designPlans?: SelectOption[];
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const PLAN = LOCALE_KEYS.planning.plan;
const PROJECT = LOCALE_KEYS.planning.project;

export function PlanForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  designPlans = [],
  onDirtyChange,
}: PlanFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = usePlanForm({
    initialValues,
    onSubmit,
    persist,
  });

  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  const [designPlanIdError, setDesignPlanIdError] = useState<
    string | undefined
  >();

  const displayError = apiError ?? formError;

  const NAME_FIELD = "name";
  const DESCRIPTION_FIELD = "description";
  const START_DATE_FIELD = "startDate";
  const DUE_DATE_FIELD = "dueDate";
  const TARGET_FIELD = "target";
  const DESIGN_PLAN_ID_FIELD = "designPlanId";

  const isProduction = form.planType === PLAN_TYPE.production;
  const shouldShowDesignPlanSelect =
    mode === DATA_FORM_MODES.create && isProduction;

  const handleFieldChange =
    (field: keyof PlanFormData) =>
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

  function handleDesignPlanChange(option: SelectOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    setDesignPlanIdError(undefined);
    handleChange(DESIGN_PLAN_ID_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  const wrappedHandleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    if (shouldShowDesignPlanSelect && !form.designPlanId) {
      setDesignPlanIdError(validationMessage.required(PLAN.labels.designPlan));
      e?.preventDefault();
      return;
    }
    setDesignPlanIdError(undefined);
    handleSubmit(e);
  };

  const selectedDesignPlan =
    designPlans.find((opt) => opt.value === form.designPlanId) ?? null;
  const shouldShowDesignPlanInfo = isProduction && !!selectedDesignPlan;

  useEffect(() => {
    if (!isProduction || !selectedDesignPlan) return;

    if (form.designPlanStartDate !== (selectedDesignPlan.startDate ?? "")) {
      handleChange("designPlanStartDate")({
        target: { value: selectedDesignPlan.startDate ?? "" },
      } as ChangeEvent<HTMLInputElement>);
    }

    if (form.designPlanDueDate !== (selectedDesignPlan.dueDate ?? "")) {
      handleChange("designPlanDueDate")({
        target: { value: selectedDesignPlan.dueDate ?? "" },
      } as ChangeEvent<HTMLInputElement>);
    }
  }, [
    form.designPlanDueDate,
    form.designPlanStartDate,
    handleChange,
    isProduction,
    selectedDesignPlan,
  ]);

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      <form onSubmit={wrappedHandleSubmit} className={styles.form} noValidate>
        <DetailGrid>
          <DetailField
            label={translateKey(PLAN.labels.type)}
            value={PLAN_TYPE_DOMAIN_TO_UI[form.planType]}
            span={2}
          />

          {form.projectName && (
            <DetailField
              label={translateKey(PROJECT.labels.name)}
              value={form.projectName}
              span={2}
            />
          )}

          <Divider className={styles.sectionDivider} />

          <FormField
            id={NAME_FIELD}
            label={translateKey(PLAN.labels.name)}
            value={form.name}
            onChange={handleFieldChange(NAME_FIELD)}
            onBlur={handleBlur(NAME_FIELD)}
            error={touched.name ? errors.name : undefined}
            maxLength={PLAN_MAX_LENGTH.name}
            span={2}
            fullWidth
            required
          />

          {shouldShowDesignPlanSelect && (
            <>
              <SelectFormField<string>
                id={DESIGN_PLAN_ID_FIELD}
                label={translateKey(PLAN.labels.designPlan)}
                options={designPlans}
                value={selectedDesignPlan}
                onChange={handleDesignPlanChange}
                error={designPlanIdError}
                message={translateKey(PLAN.hints.designPlanOnly)}
                span={2}
                fullWidth
                required
              />

              {shouldShowDesignPlanInfo && (
                <>
                  <DetailField
                    label={translateKey(PLAN.labels.designPlanStartDate)}
                    value={
                      formatDateISOToVN(form.designPlanStartDate) ||
                      form.designPlanStartDate
                    }
                  />
                  <DetailField
                    label={translateKey(PLAN.labels.designPlanDueDate)}
                    value={
                      formatDateISOToVN(form.designPlanDueDate) ||
                      form.designPlanDueDate
                    }
                  />
                </>
              )}
            </>
          )}

          {mode === DATA_FORM_MODES.update && shouldShowDesignPlanInfo && (
            <>
              <DetailField
                label={translateKey(PLAN.labels.designPlan)}
                value={selectedDesignPlan.label}
                span={2}
              />

              <DetailField
                label={translateKey(PLAN.labels.designPlanStartDate)}
                value={
                  formatDateISOToVN(form.designPlanStartDate) ||
                  form.designPlanStartDate
                }
              />
              <DetailField
                label={translateKey(PLAN.labels.designPlanDueDate)}
                value={
                  formatDateISOToVN(form.designPlanDueDate) ||
                  form.designPlanDueDate
                }
              />
            </>
          )}

          <Divider className={styles.sectionDivider} />

          <FormField
            id={START_DATE_FIELD}
            label={translateKey(PLAN.labels.startDate)}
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
            label={translateKey(PLAN.labels.dueDate)}
            type="date"
            value={form.dueDate}
            onChange={handleFieldChange(DUE_DATE_FIELD)}
            onBlur={handleBlur(DUE_DATE_FIELD)}
            error={touched.dueDate ? errors.dueDate : undefined}
            fullWidth
            required
          />

          <FormField
            id={TARGET_FIELD}
            label={translateKey(PLAN.labels.target)}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={form.target}
            onChange={handleFieldChange(TARGET_FIELD)}
            onBlur={handleBlur(TARGET_FIELD)}
            error={touched.target ? errors.target : undefined}
            span={2}
            fullWidth
            required
          />

          <RichTextareaFormField
            id={DESCRIPTION_FIELD}
            label={translateKey(PLAN.labels.description)}
            value={form.description}
            onChange={handleDescriptionChange}
            onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
            error={touched.description ? errors.description : undefined}
            maxLength={PLAN_MAX_LENGTH.description}
            span={2}
            required
          />
        </DetailGrid>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(PLAN.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
