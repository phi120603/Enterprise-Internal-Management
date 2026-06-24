import styles from "./ProjectForm.module.css";
import { useProjectForm } from "../../../hooks/project";
import {
  type ProjectFormData,
  PROJECT_MAX_LENGTH,
} from "../../../entities/project";
import { Card } from "@/components/ui/card";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid } from "@/components/composite/detail";

import { FormField } from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { type ChangeEvent, useEffect, useState } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ProjectFormProps = DataFormProps<ProjectFormData> & {
  onDirtyChange?: (dirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const PROJECT = LOCALE_KEYS.planning.project;

export function ProjectForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
}: ProjectFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useProjectForm({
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
  const DESCRIPTION_FIELD = "description";

  const handleFieldChange =
    (field: keyof ProjectFormData) =>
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
        <Card>
          <DetailGrid>
            <FormField
              id={NAME_FIELD}
              label={translateKey(PROJECT.labels.name)}
              value={form.name}
              onChange={handleFieldChange(NAME_FIELD)}
              onBlur={handleBlur(NAME_FIELD)}
              error={touched.name ? errors.name : undefined}
              maxLength={PROJECT_MAX_LENGTH.name}
              span={2}
              fullWidth
              required
            />

            <RichTextareaFormField
              id={DESCRIPTION_FIELD}
              label={translateKey(PROJECT.labels.description)}
              value={form.description}
              onChange={handleDescriptionChange}
              onBlur={() => handleBlur(DESCRIPTION_FIELD)()}
              error={touched.description ? errors.description : undefined}
              maxLength={PROJECT_MAX_LENGTH.description}
              span={2}
              required
            />
          </DetailGrid>
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending} disabled={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(PROJECT.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
