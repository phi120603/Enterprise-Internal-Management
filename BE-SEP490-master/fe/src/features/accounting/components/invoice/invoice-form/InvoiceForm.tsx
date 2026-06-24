import styles from "./InvoiceForm.module.css";
import { useInvoiceForm } from "../../../hooks/invoice";
import {
  type InvoiceFormData,
  INVOICE_MAX_LENGTH,
} from "../../../entities/invoice";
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

type InvoiceFormProps = DataFormProps<InvoiceFormData>;

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function InvoiceForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
}: InvoiceFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useInvoiceForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;

  const PARTNER_FIELD = "partner";
  const ORDER_CODE_FIELD = "orderCode";
  const PRICE_FIELD = "price";
  const DUE_DATE_FIELD = "dueDate";

  const handleFieldChange =
    (field: keyof InvoiceFormData) =>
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
                  id={PARTNER_FIELD}
                  label={translateKey(ACC.invoice.labels.partner)}
                  value={form.partner}
                  onChange={handleFieldChange(PARTNER_FIELD)}
                  onBlur={handleBlur(PARTNER_FIELD)}
                  error={touched.partner ? errors.partner : undefined}
                  maxLength={INVOICE_MAX_LENGTH.partner}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id={ORDER_CODE_FIELD}
                  label={translateKey(ACC.invoice.labels.orderCode)}
                  value={form.orderCode}
                  onChange={handleFieldChange(ORDER_CODE_FIELD)}
                  onBlur={handleBlur(ORDER_CODE_FIELD)}
                  error={touched.orderCode ? errors.orderCode : undefined}
                  fullWidth
                  required
                />

                <FormField
                  id={PRICE_FIELD}
                  label={translateKey(ACC.invoice.labels.amount)}
                  type="number"
                  value={form.price}
                  onChange={handleFieldChange(PRICE_FIELD)}
                  onBlur={handleBlur(PRICE_FIELD)}
                  error={touched.price ? errors.price : undefined}
                  fullWidth
                  required
                  format={INPUT_FORMATS.money}
                />

                <FormField
                  id={DUE_DATE_FIELD}
                  label={translateKey(ACC.invoice.labels.dueDate)}
                  type="date"
                  value={form.dueDate}
                  onChange={handleFieldChange(DUE_DATE_FIELD)}
                  onBlur={handleBlur(DUE_DATE_FIELD)}
                  error={touched.dueDate ? errors.dueDate : undefined}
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
                  ? translateKey(ACC.invoice.pages.create)
                  : translateKey(CK.saveChanges)}
              </SubmitActionButton>
            </div>
          </SplitLeft>
        </SplitRow>
      </form>
    </>
  );
}
