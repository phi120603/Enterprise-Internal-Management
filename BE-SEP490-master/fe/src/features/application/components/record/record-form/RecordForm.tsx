import {
  type RecordCreateContextSketchDomain,
  type RecordCreateContextVendorDomain,
  type RecordCreateContextOutboundNoteDomain,
  type RecordFormData,
  RECORD_MAX_LENGTH,
  RECORD_TYPE,
} from "../../../entities/record";
import { useRecordForm } from "../../../hooks/record/useRecordForm";
import { useRecordCreateVendorDetail } from "../../../hooks/record/useRecordCreateVendorDetail";
import { useEffect, useMemo, type ChangeEvent } from "react";
import { DATA_FORM_MODES, type DataFormProps } from "@/types";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  FormField,
  INPUT_FORMATS,
} from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import styles from "./RecordForm.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type SelectOption } from "@/components/composite/select-field";
import { RECORD_ITEM_CATEGORY_DOMAIN_TO_UI } from "../../../entities/record";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import {
  ITEM_CATEGORY,
  isItemMaterialCategory,
  isItemProductCategory,
} from "@/entities/item";
import { VendorFormCard } from "@/components/domain/vendor";
import { VENDOR_TYPE } from "@/entities/vendor";
import { useIconButton } from "@/hooks/ui/breakpoint/useIconButton";
import { ImageCard } from "@/components/composite/image-card";
import { TakePhotoButton } from "@/components/composite/buttons/take-photo-button";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import { APP_CONFIG } from "@/data/config/app.config";

type RecordFormProps = DataFormProps<RecordFormData> & {
  sketches?: RecordCreateContextSketchDomain[];
  sketchesLoading?: boolean;
  subcontractorVendors?: RecordCreateContextVendorDomain[];
  supplierVendors?: RecordCreateContextVendorDomain[];
  vendorsLoading?: boolean;
  materialOutboundNotes?: RecordCreateContextOutboundNoteDomain[];
  testMaterialOutboundNotes?: RecordCreateContextOutboundNoteDomain[];
  canCreateForRawMaterial?: boolean;
  canCreateForFinishedProduct?: boolean;
  imageUrl?: string;
  onTakePhoto?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
};

const RECORD = LOCALE_KEYS.application.record;
const CK = LOCALE_KEYS.common;

const TYPE_OPTIONS: SelectOption<string>[] = [
  { value: RECORD_TYPE.contract, label: translateKey(RECORD.type.contract) },
  { value: RECORD_TYPE.qttu, label: translateKey(RECORD.type.qttu) },
];

const ALL_ITEM_CATEGORY_OPTIONS: SelectOption<string>[] = [
  {
    value: ITEM_CATEGORY.material,
    label: RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[ITEM_CATEGORY.material],
  },
  {
    value: ITEM_CATEGORY.product,
    label: RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[ITEM_CATEGORY.product],
  },
  {
    value: ITEM_CATEGORY.testMaterial,
    label: RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[ITEM_CATEGORY.testMaterial],
  },
  {
    value: ITEM_CATEGORY.testProduct,
    label: RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[ITEM_CATEGORY.testProduct],
  },
];

export function RecordForm({
  mode,
  onSubmit,
  initialValues,
  pending = false,
  apiError,
  onClearApiError,
  sketches = [],
  sketchesLoading = false,
  subcontractorVendors = [],
  supplierVendors = [],
  vendorsLoading = false,
  materialOutboundNotes = [],
  testMaterialOutboundNotes = [],
  canCreateForRawMaterial = true,
  canCreateForFinishedProduct = true,
  imageUrl,
  onTakePhoto,
  onDirtyChange,
  sketchFabricDetailState,
}: RecordFormProps) {
  const iconOnly = useIconButton();
  const {
    form,
    touched,
    errors,
    formError,
    isDirty,
    handleChange,
    handleBlur,
    handleItemCategorySelect,
    handleOutboundNoteSelect,
    handleVendorSelect,
    enterVendorCreateMode,
    resetVendor,
    handleVendorFieldChange,
    handleVendorFieldBlur,
    vendorFieldErrors,
    vendorFieldTouched,
    handleSubmit,
    outboundNoteSketch,
    outboundNoteDetailLoading,
    selectedSketchDetail,
    selectedSketchPerms,
    selectedSketchDetailLoading,
  } = useRecordForm({
    initialValues,
    onSubmit,
  });

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const displayError = apiError ?? formError;

  const NAME_FIELD = "name";
  const TYPE_FIELD = "type";
  const ITEM_CATEGORY_FIELD = "itemCategory";
  const TECHNICAL_SKETCH_ID_FIELD = "technicalSketchId";
  const PAYMENT_AMOUNT_FIELD = "paymentAmount";

  const handleFieldChange =
    (field: keyof RecordFormData) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      if (apiError) onClearApiError?.();
      handleChange(field)(e);
    };

  function handleTypeChange(option: SelectOption<string> | null) {
    if (apiError) onClearApiError?.();

    handleChange(TYPE_FIELD)({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLSelectElement>);
  }

  async function handleItemCategoryChange(option: SelectOption<string> | null) {
    if (apiError) onClearApiError?.();

    if (!option) {
      return;
    }

    await handleItemCategorySelect(
      option.value as RecordFormData["itemCategory"],
    );
  }

  const selectedType = TYPE_OPTIONS.find((o) => o.value === form.type) ?? null;

  const availableCategoryOptions = useMemo(
    () =>
      ALL_ITEM_CATEGORY_OPTIONS.filter((o) => {
        if (o.value === ITEM_CATEGORY.material && !canCreateForRawMaterial)
          return false;
        if (o.value === ITEM_CATEGORY.product && !canCreateForFinishedProduct)
          return false;
        return true;
      }),
    [canCreateForRawMaterial, canCreateForFinishedProduct],
  );

  const selectedItemCategory =
    availableCategoryOptions.find((o) => o.value === form.itemCategory) ?? null;

  const activeOutboundNoteOptions = useMemo((): SelectOption<string>[] => {
    const list =
      form.itemCategory === ITEM_CATEGORY.testProduct
        ? testMaterialOutboundNotes
        : materialOutboundNotes;
    return list.map((obn) => ({ value: obn.id, label: obn.title }));
  }, [form.itemCategory, materialOutboundNotes, testMaterialOutboundNotes]);

  const selectedOutboundNote =
    activeOutboundNoteOptions.find((o) => o.value === form.outboundNoteId) ??
    null;

  const availableSketches = useMemo(() => sketches, [sketches]);
  const availableVendors = useMemo(
    () =>
      isItemMaterialCategory(form.itemCategory)
        ? supplierVendors
        : subcontractorVendors,
    [form.itemCategory, subcontractorVendors, supplierVendors],
  );

  const selectedSketchUi = useMemo(
    () =>
      selectedSketchDetail
        ? mapSketchDetailDomainToUi(selectedSketchDetail)
        : null,
    [selectedSketchDetail],
  );

  const canViewSketchFabricDetail =
    selectedSketchPerms?.canViewFabricDetail ?? false;
  const selectedVendorId =
    typeof form.vendor.id === "string" ? form.vendor.id : "";
  const {
    vendor: createRecordVendorDetail,
    loading: createRecordVendorDetailLoading,
  } = useRecordCreateVendorDetail({
    vendorId: mode === DATA_FORM_MODES.create ? selectedVendorId : "",
  });

  return (
    <>
      {displayError && (
        <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <SplitRow className={styles.stretchRow}>
          <SplitLeft>
            <Card height={CARD_HEIGHT.full}>
              <DetailGrid>
                <SelectFormField<string>
                  id={TYPE_FIELD}
                  label={translateKey(RECORD.labels.type)}
                  options={TYPE_OPTIONS}
                  value={selectedType}
                  onChange={handleTypeChange}
                  error={touched.type ? errors.type : undefined}
                  selectProps={{
                    onBlur: handleBlur(TYPE_FIELD),
                    placeholder: translateKey(
                      RECORD.labels.selectTypePlaceholder,
                    ),
                  }}
                  fullWidth
                  required
                />

                <SelectFormField<string>
                  id={ITEM_CATEGORY_FIELD}
                  label={translateKey(RECORD.labels.itemCategory)}
                  options={availableCategoryOptions}
                  value={selectedItemCategory}
                  onChange={handleItemCategoryChange}
                  error={touched.itemCategory ? errors.itemCategory : undefined}
                  selectProps={{
                    onBlur: handleBlur(ITEM_CATEGORY_FIELD),
                    placeholder: translateKey(
                      RECORD.labels.selectItemCategoryPlaceholder,
                    ),
                  }}
                  fullWidth
                  required
                />

                <FormField
                  id={NAME_FIELD}
                  label={translateKey(RECORD.labels.name)}
                  value={form.name}
                  onChange={handleFieldChange(NAME_FIELD)}
                  onBlur={handleBlur(NAME_FIELD)}
                  error={touched.name ? errors.name : undefined}
                  maxLength={RECORD_MAX_LENGTH.name}
                  span={2}
                  fullWidth
                  required
                />

                <FormField
                  id={PAYMENT_AMOUNT_FIELD}
                  label={translateKey(RECORD.labels.paymentAmount)}
                  value={String(form.paymentAmount)}
                  onChange={handleFieldChange(PAYMENT_AMOUNT_FIELD)}
                  onBlur={handleBlur(PAYMENT_AMOUNT_FIELD)}
                  error={
                    touched.paymentAmount ? errors.paymentAmount : undefined
                  }
                  type="number"
                  span={2}
                  fullWidth
                  required
                  format={INPUT_FORMATS.money}
                />

                {isItemProductCategory(form.itemCategory) && (
                  <SelectFormField<string>
                    id="outboundNoteId"
                    label={translateKey(RECORD.labels.outboundNote)}
                    options={activeOutboundNoteOptions}
                    value={selectedOutboundNote}
                    onChange={(option) => {
                      if (apiError) onClearApiError?.();
                      handleOutboundNoteSelect(option?.value ?? null);
                    }}
                    selectProps={{
                      placeholder: translateKey(
                        RECORD.labels.selectOutboundNotePlaceholder,
                      ),
                    }}
                    span={2}
                    fullWidth
                    required
                  />
                )}

                {isItemMaterialCategory(form.itemCategory) && (
                  <SelectFormField<string>
                    id={TECHNICAL_SKETCH_ID_FIELD}
                    label={translateKey(RECORD.labels.technicalSketch)}
                    message={translateKey(RECORD.labels.onlyApprovedSketch)}
                    options={availableSketches.map((s) => ({
                      value: s.id,
                      label: s.name,
                    }))}
                    value={
                      form.technicalSketchId
                        ? (availableSketches
                            .map((s) => ({ value: s.id, label: s.name }))
                            .find((o) => o.value === form.technicalSketchId) ??
                          null)
                        : null
                    }
                    onChange={(option) => {
                      if (apiError) onClearApiError?.();
                      handleChange(TECHNICAL_SKETCH_ID_FIELD)({
                        target: { value: option?.value ?? "" },
                      } as React.ChangeEvent<HTMLSelectElement>);
                    }}
                    error={
                      touched.technicalSketchId
                        ? errors.technicalSketchId
                        : undefined
                    }
                    selectProps={{
                      onBlur: handleBlur(TECHNICAL_SKETCH_ID_FIELD),
                      isLoading: sketchesLoading,
                      placeholder: sketchesLoading
                        ? translateKey(CK.loading)
                        : translateKey(
                            RECORD.labels.selectTechnicalSketchPlaceholder,
                          ),
                    }}
                    span={2}
                    fullWidth
                    required
                  />
                )}

                {isItemProductCategory(form.itemCategory) && (
                  <DetailField
                    label={translateKey(RECORD.labels.autoLoadedSketch)}
                    value={
                      outboundNoteDetailLoading
                        ? translateKey(CK.loading)
                        : (outboundNoteSketch?.name ?? "-")
                    }
                    span={2}
                  />
                )}
              </DetailGrid>
            </Card>
          </SplitLeft>

          <SplitRight>
            <ImageCard
              title={translateKey(CK.image)}
              src={imageUrl}
              height={CARD_HEIGHT.full}
              className={styles.imageCard}
            >
              {onTakePhoto && (
                <TakePhotoButton onClick={onTakePhoto} iconOnly={iconOnly} />
              )}
            </ImageCard>
          </SplitRight>
        </SplitRow>

        {(selectedSketchUi || selectedSketchDetailLoading) && (
          <>
            {selectedSketchDetailLoading ? (
              <Card>
                <DetailGrid>
                  <DetailField
                    label={translateKey(RECORD.labels.technicalSketch)}
                    value={translateKey(CK.loading)}
                  />
                </DetailGrid>
              </Card>
            ) : selectedSketchUi ? (
              <SketchDetailAccordion
                sketchUi={selectedSketchUi}
                canViewFabricDetail={canViewSketchFabricDetail}
                defaultOpen={
                  APP_CONFIG.ui.accordion.recordCreateSketchDefaultOpen
                }
                fabricDetailState={sketchFabricDetailState}
              />
            ) : null}
          </>
        )}

        <Card>
          <VendorFormCard
            vendorTypeFilter={
              isItemMaterialCategory(form.itemCategory)
                ? VENDOR_TYPE.supplier
                : VENDOR_TYPE.subcontractor
            }
            vendorOptions={availableVendors}
            optionsLoading={vendorsLoading}
            vendor={form.vendor}
            vendorError={errors.vendor}
            vendorTouched={touched.vendor}
            onVendorSelect={(v) => {
              if (apiError) onClearApiError?.();
              void handleVendorSelect(v);
            }}
            onVendorFieldChange={(field) => (e) => {
              if (apiError) onClearApiError?.();
              handleVendorFieldChange(field)(e);
            }}
            onBlurVendorField={handleVendorFieldBlur}
            vendorFieldErrors={vendorFieldErrors}
            vendorFieldTouched={vendorFieldTouched}
            onEnterCreateMode={() => {
              if (apiError) onClearApiError?.();
              void enterVendorCreateMode(form.itemCategory);
            }}
            onResetVendor={() => {
              void resetVendor();
            }}
            onBlurVendor={handleBlur("vendor")}
            title={translateKey(RECORD.labels.vendor)}
            pending={pending}
            iconOnly={iconOnly}
            withCard={false}
            vendorDetailOverride={
              mode === DATA_FORM_MODES.create
                ? createRecordVendorDetail
                : undefined
            }
            vendorDetailLoadingOverride={
              mode === DATA_FORM_MODES.create
                ? createRecordVendorDetailLoading
                : undefined
            }
            disableDefaultVendorDetailFetch={mode === DATA_FORM_MODES.create}
          />
        </Card>

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {mode === DATA_FORM_MODES.create
              ? translateKey(RECORD.pages.create)
              : translateKey(CK.saveChanges)}
          </SubmitActionButton>
        </div>
      </form>
    </>
  );
}
