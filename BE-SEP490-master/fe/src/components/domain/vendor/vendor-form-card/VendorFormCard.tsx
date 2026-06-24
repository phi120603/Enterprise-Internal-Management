import { type ChangeEvent, useMemo } from "react";
import {
  type VendorFormData,
  type VendorDetailDomain,
  type VendorType,
  VENDOR_TYPE_UI,
} from "@/entities/vendor";
import { type RecordCreateContextVendorDomain } from "@/features/application/entities/record";
import { type FieldErrors, type FieldTouched } from "@/types";
import { useVendorDetail } from "@/features/system/hooks/vendor";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { Button, BUTTON_RADIUS } from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VendorFormFields } from "@/components/domain/vendor/vendor-form-fields";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import styles from "./VendorFormCard.module.css";

/** id=undefined â†’ nothing selected; id=null â†’ creating new; id=string â†’ existing vendor */
export type VendorFormCardData = VendorFormData & { id?: string | null };

type VendorFormCardProps = {
  vendorTypeFilter?: VendorType;
  vendorOptions?: RecordCreateContextVendorDomain[];
  optionsLoading?: boolean;
  vendor: VendorFormCardData;
  vendorError?: string;
  vendorTouched?: boolean;
  onVendorSelect: (vendor: RecordCreateContextVendorDomain | null) => void;
  onVendorFieldChange: (
    field: keyof VendorFormCardData,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onEnterCreateMode: () => void;
  onResetVendor: () => void | Promise<void>;
  onBlurVendor: () => void;
  onBlurVendorField: (field: keyof VendorFormCardData) => () => void;
  vendorFieldErrors?: FieldErrors<VendorFormCardData>;
  vendorFieldTouched?: FieldTouched<VendorFormCardData>;
  title?: string;
  pending?: boolean;
  iconOnly?: boolean;
  withCard?: boolean;
  vendorDetailOverride?: VendorDetailDomain | null;
  vendorDetailLoadingOverride?: boolean;
  disableDefaultVendorDetailFetch?: boolean;
};

const VENDOR = LOCALE_KEYS.bod.vendor;
const RECORD = LOCALE_KEYS.application.record;

export function VendorFormCard({
  vendorTypeFilter,
  vendorOptions: vendors = [],
  optionsLoading = false,
  vendor,
  vendorError,
  vendorTouched,
  onVendorSelect,
  onVendorFieldChange,
  onEnterCreateMode,
  onResetVendor,
  onBlurVendor,
  onBlurVendorField,
  vendorFieldErrors,
  vendorFieldTouched,
  title,
  pending = false,
  iconOnly = false,
  withCard = true,
  vendorDetailOverride,
  vendorDetailLoadingOverride,
  disableDefaultVendorDetailFetch = false,
}: VendorFormCardProps) {
  const filteredVendors = useMemo(
    () =>
      vendorTypeFilter
        ? vendors.filter((v) => v.type === vendorTypeFilter)
        : vendors,
    [vendors, vendorTypeFilter],
  );

  const selectedVendorId = typeof vendor.id === "string" ? vendor.id : "";
  const vendorDetailQueryId = disableDefaultVendorDetailFetch
    ? ""
    : selectedVendorId;
  const { vendor: fetchedVendorDetail, loading: fetchedVendorDetailLoading } =
    useVendorDetail({ id: vendorDetailQueryId });
  const vendorDetail = vendorDetailOverride ?? fetchedVendorDetail;
  const vendorDetailLoading =
    vendorDetailLoadingOverride ?? fetchedVendorDetailLoading;

  const selectOptions: SelectOption<string>[] = filteredVendors.map((v) => ({
    value: v.id,
    label: v.name,
  }));

  const selectedVendor =
    typeof vendor.id === "string"
      ? (selectOptions.find((option) => option.value === vendor.id) ?? null)
      : null;

  const vendorFilterMessage =
    vendorTypeFilter === "supplier"
      ? translateKey(RECORD.labels.onlySupplierVendors)
      : vendorTypeFilter === "subcontractor"
        ? translateKey(RECORD.labels.onlySubcontractorVendors)
        : undefined;

  const isCreateMode = vendor.id === null;
  const isExistingVendorSelected =
    typeof vendor.id === "string" && vendor.id !== "";

  function handleSelectChange(option: SelectOption<string> | null) {
    if (!option) {
      onVendorSelect(null);
      return;
    }
    const found = filteredVendors.find((v) => v.id === option.value) ?? null;
    onVendorSelect(found);
  }

  function handleCancelCreate() {
    void onResetVendor();
  }

  const content = (
    <>
      {title && <h3 className={styles.cardTitle}>{title}</h3>}

      <DetailGrid fillHeight={false}>
        <SelectFormField<string>
          id="vendor-select"
          label={translateKey(VENDOR.labels.name)}
          message={vendorFilterMessage}
          options={selectOptions}
          value={selectedVendor}
          onChange={handleSelectChange}
          error={vendorTouched && !isCreateMode ? vendorError : undefined}
          selectProps={{
            onBlur: onBlurVendor,
            isLoading: optionsLoading,
            isDisabled: isCreateMode,
            placeholder: optionsLoading
              ? translateKey(LOCALE_KEYS.common.loading)
              : translateKey(RECORD.labels.selectVendorPlaceholder),
          }}
          span={2}
          fullWidth
          required
        />
      </DetailGrid>

      <div className={styles.createTriggerRow}>
        <Button
          type="button"
          className={styles.createNewButton}
          radius={BUTTON_RADIUS.full}
          onClick={() => {
            if (isCreateMode) {
              handleCancelCreate();
              return;
            }
            onEnterCreateMode();
          }}
          onMouseDown={(e) => e.preventDefault()}
          disabled={pending}
          icon={iconOnly}
        >
          <Icon
            name={isCreateMode ? ICON_KEYS.close : ICON_KEYS.add}
            className={styles.buttonIcon}
          />
          {!iconOnly &&
            (isCreateMode
              ? translateKey(LOCALE_KEYS.messages.system.cancel)
              : translateKey(VENDOR.actions.create))}
        </Button>
      </div>

      {isExistingVendorSelected && (
        <div className={styles.vendorDetailContent}>
          <DetailGrid fillHeight={false}>
            <DetailField
              label={translateKey(VENDOR.labels.name)}
              value={
                vendorDetailLoading
                  ? translateKey(LOCALE_KEYS.common.loading)
                  : (vendorDetail?.name ?? vendor.name)
              }
              span={2}
            />
            <DetailField
              label={translateKey(VENDOR.labels.phone)}
              value={
                vendorDetailLoading
                  ? translateKey(LOCALE_KEYS.common.loading)
                  : (vendorDetail?.phone ?? "")
              }
            />
            <DetailField
              label={translateKey(VENDOR.labels.type)}
              value={
                vendorDetailLoading
                  ? translateKey(LOCALE_KEYS.common.loading)
                  : vendorDetail
                    ? (VENDOR_TYPE_UI[vendorDetail.type] ?? vendorDetail.type)
                    : ""
              }
            />
            <DetailField
              label={translateKey(VENDOR.labels.address)}
              value={
                vendorDetailLoading
                  ? translateKey(LOCALE_KEYS.common.loading)
                  : (vendorDetail?.address ?? "")
              }
              span={2}
            />
            {vendorDetail?.description && (
              <DetailField
                label={translateKey(VENDOR.labels.description)}
                useValueContainer={false}
                value={
                  <RichTextDisplay
                    html={vendorDetail.description}
                    variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                    emptyFallback={translateKey(LOCALE_KEYS.common.noData)}
                  />
                }
                span={2}
              />
            )}
          </DetailGrid>
        </div>
      )}

      {isCreateMode && (
        <div className={styles.createFormContent}>
          <VendorFormFields
            values={vendor}
            errors={vendorFieldErrors}
            touched={vendorFieldTouched}
            onChange={onVendorFieldChange}
            onBlur={onBlurVendorField}
            typeDisabled
          />
        </div>
      )}
    </>
  );

  if (!withCard) {
    return content;
  }

  return <Card>{content}</Card>;
}
