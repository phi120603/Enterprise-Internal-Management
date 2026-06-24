import { useMemo } from "react";
import {
  type HardGrnCreateContextSoftGrnDomain,
  type HardGrnFormData,
} from "@/features/application/entities/hard-grn";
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
import { HardGrnItemSubList } from "../hard-grn-item-sub-list";
import { useHardGrnForm } from "@/features/application/hooks/hard-grn";
import styles from "./HardGrnForm.module.css";

type HardGrnFormProps = DataFormProps<HardGrnFormData> & {
  softGrns?: HardGrnCreateContextSoftGrnDomain[];
  contextLoading?: boolean;
  onDirtyChange?: (isDirty: boolean) => void;
  initialItems?: SoftItem[];
};

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const CK = LOCALE_KEYS.common;

export function HardGrnForm({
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
}: HardGrnFormProps) {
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
  } = useHardGrnForm({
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
    softGrnOptions.find((option) => option.value === form.softGrnId) ?? null;

  return (
    <form className={styles["hardGrn-form"]} onSubmit={handleSubmit} noValidate>
      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}

      <Card>
        <DetailGrid>
          <FormField
            id="title"
            label={translateKey(HARD_GRN.labels.title)}
            value={form.title}
            onChange={handleTitleChange}
            onBlur={handleBlur("title")}
            error={touched.title ? errors.title : undefined}
            span={2}
            required
          />

          <SelectFormField<string>
            id="softGrnId"
            label={translateKey(HARD_GRN.labels.softGrn)}
            message={translateKey(HARD_GRN.labels.eligibleSoftGrnOnly)}
            options={softGrnOptions}
            value={selectedSoftGrn}
            onChange={handleSoftGrnChange}
            error={touched.softGrnId ? errors.softGrnId : undefined}
            selectProps={{
              isLoading: contextLoading,
              isDisabled: isUpdateMode,
              placeholder: contextLoading
                ? translateKey(CK.loading)
                : translateKey(HARD_GRN.labels.selectSoftGrnPlaceholder),
              onBlur: handleBlur("softGrnId"),
            }}
            span={2}
            fullWidth
            required
          />
        </DetailGrid>
      </Card>

      {form.softGrnId && (
        <Card>
          <HardGrnItemSubList
            items={softGrnItems}
            itemCategory={softGrnItems[0]?.itemCategory ?? "product"}
          />
        </Card>
      )}

      <div className={styles.submitSection}>
        <SubmitActionButton loading={pending}>
          {translateKey(
            isUpdateMode ? HARD_GRN.pages.update : HARD_GRN.pages.create,
          )}
        </SubmitActionButton>
      </div>
    </form>
  );
}
