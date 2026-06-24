import {
  ALERT_VARIANTS,
  Alert,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { Card } from "@/components/ui/card";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { type ChangeEvent } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  type FabricFormData,
  FABRIC_MAX_LENGTH,
} from "../../../entities/fabric";
import { useFabricForm } from "../../../hooks/fabric/useFabricForm";
import styles from "./FabricForm.module.css";

type FabricFormProps = DataFormProps<FabricFormData>;

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

export function FabricForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
}: FabricFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFabricForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;

  const NAME_FIELD = "name";
  const CODE_FIELD = "code";
  const MATERIAL_FIELD = "material";
  const NOTE_FIELD = "note";

  const handleFieldChange =
    (field: keyof FabricFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      handleChange(field)(e);
    };

  function handleNoteChange(value: string) {
    if (apiError) onClearApiError?.();
    handleChange(NOTE_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLTextAreaElement>);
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
              label={translateKey(TAG.fabric.labels.name)}
              value={form.name}
              onChange={handleFieldChange(NAME_FIELD)}
              onBlur={handleBlur(NAME_FIELD)}
              error={touched.name ? errors.name : undefined}
              maxLength={FABRIC_MAX_LENGTH.name}
              fullWidth
              span={2}
              required
            />

            <FormField
              id={CODE_FIELD}
              label={translateKey(TAG.fabric.labels.code)}
              value={form.code}
              onChange={handleFieldChange(CODE_FIELD)}
              onBlur={handleBlur(CODE_FIELD)}
              error={touched.code ? errors.code : undefined}
              maxLength={FABRIC_MAX_LENGTH.code}
              fullWidth
              required
            />

            <FormField
              id={MATERIAL_FIELD}
              label={translateKey(TAG.fabric.labels.material)}
              value={form.material}
              onChange={handleFieldChange(MATERIAL_FIELD)}
              onBlur={handleBlur(MATERIAL_FIELD)}
              error={touched.material ? errors.material : undefined}
              maxLength={FABRIC_MAX_LENGTH.material}
              fullWidth
              required
            />

            <RichTextareaFormField
              id={NOTE_FIELD}
              label={translateKey(TAG.fabric.labels.notes)}
              value={form.note}
              onChange={handleNoteChange}
              onBlur={handleBlur(NOTE_FIELD)}
              error={touched.note ? errors.note : undefined}
              maxLength={FABRIC_MAX_LENGTH.note}
              span={2}
              toolbarWrap={true}
              fullWidth
            />
          </DetailGrid>
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(TAG.fabric.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
