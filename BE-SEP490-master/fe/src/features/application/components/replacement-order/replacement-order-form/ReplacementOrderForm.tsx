import { useMemo } from "react";
import {
  type ReplacementOrderCreateContextSoftGrnDomain,
  type ReplacementOrderFormData,
} from "@/features/application/entities/replacement-order";
import { type SoftItem } from "@/entities/soft-item";
import { type DataFormProps } from "@/types";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { useReplacementOrderForm } from "@/features/application/hooks/replacement-order";
import { ReplacementOrderItemSubList } from "../replacement-order-item-sub-list";
import styles from "./ReplacementOrderForm.module.css";

type ReplacementOrderFormProps = DataFormProps<ReplacementOrderFormData> & {
  softGrns?: ReplacementOrderCreateContextSoftGrnDomain[];
  contextLoading?: boolean;
  onDirtyChange?: (isDirty: boolean) => void;
  initialItems?: SoftItem[];
};

const QC = LOCALE_KEYS.application.replacementOrder;
const CK = LOCALE_KEYS.common;

export function ReplacementOrderForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  softGrns = [],
  contextLoading = false,
  onDirtyChange,
  initialItems,
}: ReplacementOrderFormProps) {
  const {
    form,
    softGrnItems,
    errors,
    touched,
    isUpdateMode,
    handleBlur,
    handleTitleChange,
    handleSoftGrnChange,
    handleSubmit,
  } = useReplacementOrderForm({
    mode,
    initialValues,
    onSubmit,
    apiError,
    onClearApiError,
    onDirtyChange,
    initialItems,
  });

  const softGrnOptions = useMemo<SelectOption<string>[]>(
    () =>
      softGrns.map((softGrn) => ({ value: softGrn.id, label: softGrn.title })),
    [softGrns],
  );

  const selectedSoftGrn =
    softGrnOptions.find((o) => o.value === form.softGrnId) ?? null;

  return (
    <form
      className={styles["replacementOrder-form"]}
      onSubmit={handleSubmit}
      noValidate
    >
      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}

      <Card>
        <DetailGrid>
          {/* Title */}
          <FormField
            id="title"
            label={translateKey(QC.labels.title)}
            value={form.title}
            onChange={handleTitleChange}
            onBlur={handleBlur("title")}
            error={touched.title ? errors.title : undefined}
            span={2}
            required
          />

          {/* Soft GRN select */}
          <SelectFormField<string>
            id="softGrnId"
            label={translateKey(QC.labels.softGrn)}
            message={translateKey(QC.labels.eligibleSoftGrnOnly)}
            options={softGrnOptions}
            value={selectedSoftGrn}
            onChange={handleSoftGrnChange}
            error={touched.softGrnId ? errors.softGrnId : undefined}
            selectProps={{
              isLoading: contextLoading,
              isDisabled: isUpdateMode,
              placeholder: contextLoading
                ? translateKey(CK.loading)
                : translateKey(QC.labels.selectSoftGrnPlaceholder),
              onBlur: handleBlur("softGrnId"),
            }}
            span={2}
            fullWidth
            required
          />
        </DetailGrid>
      </Card>

      {/* Items (view-only) */}
      {form.softGrnId && (
        <Card>
          <ReplacementOrderItemSubList
            items={softGrnItems}
            itemCategory={softGrnItems[0]?.itemCategory ?? "product"}
          />
        </Card>
      )}

      <div className={styles.submitSection}>
        <SubmitActionButton loading={pending}>
          {translateKey(isUpdateMode ? QC.pages.update : QC.pages.create)}
        </SubmitActionButton>
      </div>
    </form>
  );
}
