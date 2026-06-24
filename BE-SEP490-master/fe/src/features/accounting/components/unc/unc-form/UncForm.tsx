import styles from "./UncForm.module.css";
import { useUncForm } from "../../../hooks/unc";
import { type UncFormData, UNC_MAX_LENGTH } from "../../../entities/unc";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  FormField,
  INPUT_FORMATS,
} from "@/components/composite/form/form-field/FormField";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { SplitRow, SplitLeft } from "@/components/composite/split-row";
import { type ChangeEvent } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type UncFormProps = DataFormProps<UncFormData>;

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function UncForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
}: UncFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useUncForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;

  const CODE_FIELD = "code";
  const AMOUNT_FIELD = "amount";
  const PROCESSED_DATE_FIELD = "processedDate";

  const handleFieldChange =
    (field: keyof UncFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      handleChange(field)(e);
    };

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <SplitRow>
          <SplitLeft>
            <Card>
              <DetailGrid>
                <FormField
                  id={CODE_FIELD}
                  label={translateKey(ACC.unc.labels.code)}
                  value={form.code}
                  onChange={handleFieldChange(CODE_FIELD)}
                  onBlur={handleBlur(CODE_FIELD)}
                  error={touched.code ? errors.code : undefined}
                  maxLength={UNC_MAX_LENGTH.code}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id={AMOUNT_FIELD}
                  label={translateKey(ACC.unc.labels.amount)}
                  type="number"
                  value={form.amount}
                  onChange={handleFieldChange(AMOUNT_FIELD)}
                  onBlur={handleBlur(AMOUNT_FIELD)}
                  error={touched.amount ? errors.amount : undefined}
                  fullWidth
                  required
                  format={INPUT_FORMATS.money}
                />

                <FormField
                  id={PROCESSED_DATE_FIELD}
                  label={translateKey(ACC.unc.labels.processedDate)}
                  type="date"
                  value={form.processedDate}
                  onChange={handleFieldChange(PROCESSED_DATE_FIELD)}
                  onBlur={handleBlur(PROCESSED_DATE_FIELD)}
                  error={
                    touched.processedDate ? errors.processedDate : undefined
                  }
                  fullWidth
                  required
                />
              </DetailGrid>
            </Card>
          </SplitLeft>
        </SplitRow>

        {mode === DATA_FORM_MODES.update && (
          <SplitRow>
            <SplitLeft>
              <Card>
                <DetailGrid>
                  <DetailField
                    label={translateKey(CK.id)}
                    value="Auto generated"
                  />
                  <DetailField
                    label={translateKey(CK.date)}
                    value="Auto generated"
                  />
                </DetailGrid>
              </Card>
            </SplitLeft>
          </SplitRow>
        )}

        <SplitRow>
          <SplitLeft>
            <div className={styles.submitSection}>
              <SubmitActionButton loading={pending}>
                {mode === DATA_FORM_MODES.create
                  ? translateKey(ACC.unc.pages.create)
                  : translateKey(CK.saveChanges)}
              </SubmitActionButton>
            </div>
          </SplitLeft>
        </SplitRow>
      </form>
    </>
  );
}
