import styles from "./VendorForm.module.css";
import { useVendorForm } from "@/features/system/hooks/vendor";
import {
  type VendorFormData,
  VENDOR_STATUS,
  VENDOR_STATUS_UI,
} from "@/entities/vendor";
import { Card } from "@/components/ui/card";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { VendorFormFields } from "@/components/domain/vendor";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type SyntheticEvent,
} from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type DataFormProps, DATA_FORM_MODES } from "@/types";

type VendorFormProps = DataFormProps<VendorFormData> & {
  statusLocked?: boolean;
  statusLockMessage?: string;
  statusWarning?: string;
  onDirtyChange?: (isDirty: boolean) => void;
};

const CK = LOCALE_KEYS.common;
const BOD = LOCALE_KEYS.bod;

const STATUS_OPTIONS = [
  { value: VENDOR_STATUS.active, label: VENDOR_STATUS_UI.active },
  { value: VENDOR_STATUS.inactive, label: VENDOR_STATUS_UI.inactive },
];

export function VendorForm({
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  mode = DATA_FORM_MODES.create,
  statusLocked = false,
  statusLockMessage,
  statusWarning,
  onDirtyChange,
}: VendorFormProps) {
  const persist = mode === DATA_FORM_MODES.create;
  const {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useVendorForm({
    initialValues,
    onSubmit,
    persist,
  });

  const displayError = apiError ?? formError;
  const [isDirty, setIsDirty] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  function markDirty() {
    if (!isDirty) {
      setIsDirty(true);
    }
  }

  const handleFormElementSubmit = (e?: SyntheticEvent<HTMLFormElement>) => {
    setSubmitAttempted(true);
    handleSubmit(e);
  };

  const STATUS_FIELD = "status";
  const TYPE_FIELD = "type";

  const handleFieldChange =
    (field: keyof VendorFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      markDirty();
      handleChange(field)(e);
    };

  const selectedStatus =
    STATUS_OPTIONS.find((opt) => opt.value === form.status) ?? null;

  function handleStatusChange(option: { value: string; label: string } | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(STATUS_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  function handleTypeChange(option: { value: string; label: string } | null) {
    if (apiError) onClearApiError?.();
    markDirty();
    handleChange(TYPE_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}
      {statusWarning && (
        <Alert variant={ALERT_VARIANTS.warning}>{statusWarning}</Alert>
      )}

      <form
        onSubmit={handleFormElementSubmit}
        className={styles.form}
        noValidate
      >
        <Card>
          <VendorFormFields
            values={form}
            errors={errors}
            touched={touched}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            onTypeChange={handleTypeChange}
            onStatusChange={handleStatusChange}
            showType={true}
            showStatus={mode === DATA_FORM_MODES.update}
            typeDisabled={mode === DATA_FORM_MODES.update}
            statusDisabled={statusLocked}
            statusLockMessage={statusLockMessage}
            statusOptions={STATUS_OPTIONS}
            selectedStatus={selectedStatus}
            submitAttempted={submitAttempted}
          />
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(BOD.vendor.actions.create)
              : translateKey(CK.save)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
