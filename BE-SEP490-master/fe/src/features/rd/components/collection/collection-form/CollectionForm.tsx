import styles from "./CollectionForm.module.css";
import { useCollectionForm } from "../../../hooks/collection";
import {
  type CollectionFormData,
  COLLECTION_MAX_LENGTH,
} from "@/entities/collection";
import { Card } from "@/components/ui/card";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { type SelectOption } from "@/components/composite/select-field";
import { type ChangeEvent, useState, useEffect } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";

type PlanOption = SelectOption<string>;

type CollectionFormProps = DataFormProps<CollectionFormData> & {
  planOptions?: PlanOption[];
  loadingPlans?: boolean;
  onDirtyChange?: (dirty: boolean) => void;
  lockPlanSelection?: boolean;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const COLLECTION_PLAN_LABEL_KEY = "rd.collection.labels.plan";
const COLLECTION_PLAN_PLACEHOLDER_KEY =
  "rd.collection.labels.selectPlanPlaceholder";
const COLLECTION_NO_PLAN_OPTIONS_KEY = "rd.collection.labels.noPlanOptions";
const COLLECTION_PLAN_HINT_KEY = "rd.collection.labels.designPlanOnlyHint";

export function CollectionForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  planOptions = [],
  loadingPlans = false,
  onDirtyChange,
  lockPlanSelection = false,
}: CollectionFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useCollectionForm({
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
    if (!isDirty) setIsDirty(true);
  }

  const NAME_FIELD = "name";
  const CODE_FIELD = "code";
  const PLAN_ID_FIELD = "planId";

  const isPlanLocked = mode === DATA_FORM_MODES.update || lockPlanSelection;

  const selectedPlan =
    planOptions.find((opt) => opt.value === form.planId) ?? null;

  const handleFieldChange =
    (field: keyof CollectionFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  function handlePlanChange(option: PlanOption | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(PLAN_ID_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <Card>
          <DetailGrid>
            <SelectFormField<string>
              id={PLAN_ID_FIELD}
              label={translateKey(COLLECTION_PLAN_LABEL_KEY)}
              options={planOptions}
              value={selectedPlan}
              onChange={handlePlanChange}
              error={touched.planId ? errors.planId : undefined}
              message={translateKey(COLLECTION_PLAN_HINT_KEY)}
              selectProps={{
                onBlur: handleBlur(PLAN_ID_FIELD),
                isLoading: loadingPlans,
                isDisabled: loadingPlans || isPlanLocked,
                placeholder: isPlanLocked
                  ? undefined
                  : translateKey(COLLECTION_PLAN_PLACEHOLDER_KEY),
                noOptionsMessage: () =>
                  translateKey(COLLECTION_NO_PLAN_OPTIONS_KEY),
              }}
              reserveHelperSpace
              span={2}
              fullWidth
              required
            />
            <FormField
              id={NAME_FIELD}
              label={translateKey(RD.collection.labels.name)}
              value={form.name}
              onChange={handleFieldChange(NAME_FIELD)}
              onBlur={handleBlur(NAME_FIELD)}
              error={touched.name ? errors.name : undefined}
              maxLength={COLLECTION_MAX_LENGTH.name}
              span={2}
              fullWidth
              required
            />
            <FormField
              id={CODE_FIELD}
              label={translateKey(RD.collection.labels.code)}
              value={form.code}
              onChange={handleFieldChange(CODE_FIELD)}
              onBlur={handleBlur(CODE_FIELD)}
              error={touched.code ? errors.code : undefined}
              maxLength={COLLECTION_MAX_LENGTH.code}
              span={2}
              fullWidth
              required
            />
          </DetailGrid>
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(RD.collection.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
