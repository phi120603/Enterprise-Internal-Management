import { type ChangeEvent, useMemo } from "react";
import {
  type RecordVendorFormData,
} from "../../../../entities/record";
import {
  type VendorTableDomain,
  VENDOR_TYPE,
  VENDOR_TYPE_UI,
} from "@/entities/vendor";
import { type ItemCategory, isItemProductCategory } from "@/entities/item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { useVendorList, useVendorDetail } from "@/features/system/hooks/vendor";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { Collapsible } from "@/components/composite/collapsible";
import { Button, BUTTON_RADIUS } from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VendorFormFields } from "@/components/domain/vendor";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import styles from "./RecordVendorCard.module.css";

type RecordVendorCardProps = {
  itemCategory: ItemCategory;
  vendor: RecordVendorFormData;
  vendorError: string | undefined;
  vendorTouched: boolean | undefined;
  onVendorSelect: (vendor: VendorTableDomain | null) => void;
  onVendorFieldChange: (
    field: keyof RecordVendorFormData,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onEnterCreateMode: (itemCategory: ItemCategory) => void;
  onResetVendor: () => void | Promise<void>;
  onBlurVendor: () => void;
  onBlurVendorField: (field: keyof RecordVendorFormData) => () => void;
  vendorFieldErrors?: FieldErrors<RecordVendorFormData>;
  vendorFieldTouched?: FieldTouched<RecordVendorFormData>;
  pending?: boolean;
  iconOnly?: boolean;
};

const RECORD = LOCALE_KEYS.application.record;
const VENDOR = LOCALE_KEYS.bod.vendor;

export function RecordVendorCard({
  itemCategory,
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
  pending = false,
  iconOnly = false,
}: RecordVendorCardProps) {
  // product → subcontractor, material → supplier
  const vendorTypeFilter =
    isItemProductCategory(itemCategory)
      ? VENDOR_TYPE.subcontractor
      : VENDOR_TYPE.supplier;

  const { response, loading } = useVendorList({ query: {} });
  const vendors = response?.page.items ?? [];

  const filteredVendors = useMemo(
    () => vendors.filter((v) => v.type === vendorTypeFilter),
    [vendors, vendorTypeFilter],
  );

  const selectedVendorId = typeof vendor.id === "string" ? vendor.id : "";
  const { vendor: vendorDetail, loading: vendorDetailLoading } =
    useVendorDetail({ id: selectedVendorId });

  const vendorOptions: SelectOption<string>[] = filteredVendors.map((v) => ({
    value: v.id,
    label: v.name,
  }));

  const selectedVendor =
    typeof vendor.id === "string"
      ? (vendorOptions.find((o) => o.value === vendor.id) ?? null)
      : null;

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

  function handleCreateNewClick() {
    onEnterCreateMode(itemCategory);
  }

  function handleCancelCreate() {
    void onResetVendor();
  }

  return (
    <Card>
      <h3 className={styles.cardTitle}>{translateKey(RECORD.labels.vendor)}</h3>

      <DetailGrid>
        <SelectFormField<string>
          id="vendor-select"
          label={translateKey(RECORD.labels.vendor)}
          options={vendorOptions}
          value={selectedVendor}
          onChange={handleSelectChange}
          error={vendorTouched && !isCreateMode ? vendorError : undefined}
          selectProps={{
            onBlur: onBlurVendor,
            isLoading: loading,
            isDisabled: isCreateMode,
            placeholder: loading
              ? translateKey(LOCALE_KEYS.common.loading)
              : translateKey(RECORD.labels.selectVendorPlaceholder),
          }}
          span={2}
          fullWidth
          required
        />
      </DetailGrid>

      <Collapsible
        open={isCreateMode}
        onOpenChange={(open) => {
          if (!open) handleCancelCreate();
        }}
      >
        <div className={styles.createTriggerRow}>
          <Collapsible.Trigger asChild>
            <Button
              type="button"
              className={styles.createNewButton}
              radius={BUTTON_RADIUS.full}
              onClick={handleCreateNewClick}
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
          </Collapsible.Trigger>
        </div>

        {isExistingVendorSelected && (
          <div className={styles.vendorDetailContent}>
            <DetailGrid>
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

        <Collapsible.Content unmountOnClose>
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
        </Collapsible.Content>
      </Collapsible>
    </Card>
  );
}
