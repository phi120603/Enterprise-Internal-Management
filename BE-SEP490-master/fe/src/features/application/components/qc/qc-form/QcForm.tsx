import { useMemo } from "react";
import {
  type QcCreateContextSoftGrnDomain,
  type QcFormData,
} from "@/features/application/entities/qc";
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
import { useQcForm } from "@/features/application/hooks/qc";
import { QcItemSubList } from "./qc-item-sub-list";
import styles from "./QcForm.module.css";

type QcFormProps = DataFormProps<QcFormData> & {
  softGrns?: QcCreateContextSoftGrnDomain[];
  contextLoading?: boolean;
  onDirtyChange?: (isDirty: boolean) => void;
};

const QC = LOCALE_KEYS.application.qc;
const CK = LOCALE_KEYS.common;

export function QcForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  softGrns = [],
  contextLoading = false,
  onDirtyChange,
}: QcFormProps) {
  const {
    form,
    errors,
    touched,
    itemsClientError,
    isUpdateMode,
    loadingSoftGrnDetail,
    isSubmitDisabled,
    handleBlur,
    handleTitleChange,
    handleSoftGrnChange,
    handlePassedQuantityChange,
    handleNoteChange,
    handleSubmit,
  } = useQcForm({
    mode,
    initialValues,
    onSubmit,
    apiError,
    onClearApiError,
    onDirtyChange,
  });

  const softGrnOptions = useMemo<SelectOption<string>[]>(
    () => softGrns.map((g) => ({ value: g.id, label: g.title })),
    [softGrns],
  );

  const selectedSoftGrn =
    softGrnOptions.find((o) => o.value === form.softGrnId) ?? null;

  return (
    <form className={styles["qc-form"]} onSubmit={handleSubmit} noValidate>
      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}
      {itemsClientError && (
        <Alert variant={ALERT_VARIANTS.error}>{itemsClientError}</Alert>
      )}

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
            message={translateKey(QC.labels.onlyApprovedSoftGrn)}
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

      {/* Dòng hàng: luôn hiển thị khu vực sau khi chọn Soft GRN (trạng thái tải / có dòng / không có dòng). */}
      {form.softGrnId && (
        <Card>
          <div className={styles.itemsSection}>
            {loadingSoftGrnDetail ? (
              <p className={styles.itemsHint}>
                {translateKey(QC.errors.loadingSoftGrnDetail)}
              </p>
            ) : form.items.length > 0 ? (
              <QcItemSubList
                items={form.items}
                onPassedQuantityChange={handlePassedQuantityChange}
                onNoteChange={handleNoteChange}
              />
            ) : (
              <p className={styles.itemsHint}>
                {translateKey(QC.errors.softGrnHasNoLines)}
              </p>
            )}
          </div>
        </Card>
      )}

      <div className={styles.submitSection}>
        <SubmitActionButton
          loading={pending}
          disabled={pending || isSubmitDisabled}
        >
          {translateKey(isUpdateMode ? QC.pages.update : QC.pages.create)}
        </SubmitActionButton>
      </div>
    </form>
  );
}
