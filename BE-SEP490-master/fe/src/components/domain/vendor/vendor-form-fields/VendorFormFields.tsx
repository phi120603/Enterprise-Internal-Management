import { type ChangeEvent } from "react";
import {
  type VendorFormData,
  VENDOR_MAX_LENGTH,
  VENDOR_TYPE,
  VENDOR_TYPE_UI,
} from "@/entities/vendor";
import { type FieldErrors, type FieldTouched } from "@/types";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { LocationPickerFormField } from "@/components/composite/form/location-picker-form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PHONE_DIGITS_PATTERN } from "@/utils";
import styles from "./VendorFormFields.module.css";

const BOD = LOCALE_KEYS.bod;

const TYPE_OPTIONS: SelectOption<string>[] = [
  { value: VENDOR_TYPE.subcontractor, label: VENDOR_TYPE_UI.subcontractor },
  { value: VENDOR_TYPE.supplier, label: VENDOR_TYPE_UI.supplier },
];

export type VendorFormFieldsProps = {
  values: VendorFormData;
  errors?: FieldErrors<VendorFormData>;
  touched?: FieldTouched<VendorFormData>;
  onChange: (
    field: keyof VendorFormData,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onBlur?: (field: keyof VendorFormData) => () => void;
  onTypeChange?: (option: SelectOption<string> | null) => void;
  onStatusChange?: (option: SelectOption<string> | null) => void;
  showType?: boolean;
  showStatus?: boolean;
  statusOptions?: SelectOption<string>[];
  selectedStatus?: SelectOption<string> | null;
  typeDisabled?: boolean;
  statusDisabled?: boolean;
  statusLockMessage?: string;
  submitAttempted?: boolean;
};

export function VendorFormFields({
  values,
  errors = {},
  touched = {},
  onChange,
  onBlur,
  onTypeChange,
  onStatusChange,
  showType = true,
  showStatus = false,
  statusOptions = [],
  selectedStatus = null,
  typeDisabled = false,
  statusDisabled = false,
  statusLockMessage,
  submitAttempted = false,
}: VendorFormFieldsProps) {
  const NAME_FIELD = "name" as const;
  const ADDRESS_FIELD = "address" as const;
  const DESCRIPTION_FIELD = "description" as const;
  const PHONE_FIELD = "phone" as const;
  const TYPE_FIELD = "type" as const;
  const STATUS_FIELD = "status" as const;

  const selectedType =
    TYPE_OPTIONS.find((o) => o.value === values.type) ?? null;

  function handleDescriptionChange(value: string) {
    onChange(DESCRIPTION_FIELD)({
      target: { value },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
    <DetailGrid fillHeight={false}>
      <FormField
        id={NAME_FIELD}
        label={translateKey(BOD.vendor.labels.name)}
        value={values.name}
        onChange={onChange(NAME_FIELD)}
        onBlur={onBlur?.(NAME_FIELD)}
        error={submitAttempted || touched.name ? errors.name : undefined}
        maxLength={VENDOR_MAX_LENGTH.name}
        span={2}
        fullWidth
        required
      />

      <FormField
        id={PHONE_FIELD}
        label={translateKey(BOD.vendor.labels.phone)}
        value={values.phone}
        onChange={onChange(PHONE_FIELD)}
        onBlur={onBlur?.(PHONE_FIELD)}
        error={submitAttempted || touched.phone ? errors.phone : undefined}
        type="tel"
        inputMode="numeric"
        pattern={PHONE_DIGITS_PATTERN}
        maxLength={VENDOR_MAX_LENGTH.phone}
        fullWidth
        required
      />

      {showType && (
        <SelectFormField<string>
          id={TYPE_FIELD}
          label={translateKey(BOD.vendor.labels.type)}
          options={TYPE_OPTIONS}
          value={selectedType}
          onChange={onTypeChange ?? (() => {})}
          error={submitAttempted || touched.type ? errors.type : undefined}
          selectProps={{
            onBlur: onBlur?.(TYPE_FIELD),
            isDisabled: typeDisabled,
            placeholder: translateKey(BOD.vendor.labels.selectTypePlaceholder),
          }}
          fullWidth
          required
        />
      )}

      {showStatus && (
        <div className={styles.statusSection}>
          <SelectFormField<string>
            id={STATUS_FIELD}
            label={translateKey(BOD.vendor.labels.status)}
            options={statusOptions}
            value={selectedStatus}
            onChange={onStatusChange ?? (() => {})}
            error={
              submitAttempted || touched.status ? errors.status : undefined
            }
            selectProps={{
              onBlur: onBlur?.(STATUS_FIELD),
              isDisabled: statusDisabled,
              placeholder: translateKey(
                BOD.vendor.labels.selectStatusPlaceholder,
              ),
            }}
            fullWidth
            required
          />
          {statusLockMessage && (
            <Alert variant={ALERT_VARIANTS.warning}>{statusLockMessage}</Alert>
          )}
        </div>
      )}

      <LocationPickerFormField
        id={ADDRESS_FIELD}
        label={translateKey(BOD.vendor.labels.address)}
        value={values.address}
        onChange={(value: string) =>
          onChange(ADDRESS_FIELD)({
            target: { value },
          } as ChangeEvent<HTMLInputElement>)
        }
        onBlur={onBlur?.(ADDRESS_FIELD)}
        error={submitAttempted || touched.address ? errors.address : undefined}
        maxLength={VENDOR_MAX_LENGTH.address}
        span={2}
        required
      />

      <RichTextareaFormField
        id={DESCRIPTION_FIELD}
        label={translateKey(BOD.vendor.labels.description)}
        value={values.description}
        onChange={handleDescriptionChange}
        onBlur={() => onBlur?.(DESCRIPTION_FIELD)?.()}
        error={
          submitAttempted || touched.description
            ? errors.description
            : undefined
        }
        maxLength={VENDOR_MAX_LENGTH.description}
        span={2}
        fullWidth
        toolbarWrap={true}
      />
    </DetailGrid>
  );
}
