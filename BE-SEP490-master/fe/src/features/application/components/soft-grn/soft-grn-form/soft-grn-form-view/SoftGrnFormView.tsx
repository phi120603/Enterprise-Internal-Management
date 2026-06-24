import { type RefObject } from "react";
import { DATA_FORM_MODES, type FieldErrors, type FieldTouched } from "@/types";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { type ItemCategory, type ItemTableDomain } from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnFormData,
  type SoftGrnItemFormData,
} from "@/features/application/entities/soft-grn";
import { type RecordDetailDomain } from "@/features/application/entities/record";
import { type SketchDetailDomain } from "@/entities/sketch";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatVnd } from "@/utils/currency.util";
import { SoftGrnItemSubList } from "./soft-grn-item-sub-list";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import { APP_CONFIG } from "@/data/config/app.config";
import styles from "../SoftGrnForm.module.css";

type SoftGrnFormStateProps = {
  form: SoftGrnFormData;
  errors: FieldErrors<SoftGrnFormData>;
  touched: FieldTouched<SoftGrnFormData>;
};

type SoftGrnSourceSectionProps = {
  recordDetail: RecordDetailDomain | null;
  replacementOrderDetailLoading: boolean;
  replacementOrdersLoading: boolean;
  recordsLoading: boolean;
  availableRecordOptions: SelectOption<string>[];
  replacementOrderOptions: SelectOption<string>[];
  selectedRecord: SelectOption<string> | null;
  selectedReplacementOrder: SelectOption<string> | null;
  shouldShowRecordSelect: boolean;
  shouldShowRecordClearButton: boolean;
  shouldShowReplacementOrderSelect: boolean;
  shouldShowReplacementOrderClearButton: boolean;
  hasSourceSelection: boolean;
  isRecordSource: boolean;
  isReplacementOrderSource: boolean;
  importedTotalAmount: number;
};

type SoftGrnItemSectionProps = {
  currentItemCategory: ItemCategory;
  sketchDetail: SketchDetailDomain | null;
  canViewFabricDetail: boolean;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  itemErrors: FieldErrors<SoftGrnItemFormData>[];
  itemTouched: FieldTouched<SoftGrnItemFormData>[];
};

type SoftGrnFormActions = {
  onSubmit: (event?: React.SyntheticEvent<HTMLFormElement>) => void;
  onTitleChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  onRecordSelectChange: (option: SelectOption<string> | null) => Promise<void>;
  onReplacementOrderChange: (
    option: SelectOption<string> | null,
  ) => Promise<void>;
  onClearRecordSelection: () => Promise<void>;
  onClearReplacementOrderSelection: () => Promise<void>;
  onBlur: (key: keyof Omit<SoftGrnFormData, "items">) => () => void;
  onItemUpdate: (index: number, data: SoftGrnItemFormData) => void;
  onItemSelect: (index: number, item: ItemTableDomain | null) => Promise<void>;
  onEnterCreateMode: (index: number) => Promise<void>;
  onResetItem: (index: number) => Promise<void>;
  onItemFieldChange: (
    index: number,
    field: keyof SoftGrnItemFormData,
  ) => (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
  onItemBlur: (index: number, field: keyof SoftGrnItemFormData) => () => void;
  onRemoveItem: (index: number) => Promise<void>;
  onAddItem: () => void;
};

type SoftGrnFormViewProps = {
  mode: DataFormMode;
  pending: boolean;
  displayError?: string;
  displayErrorRef: RefObject<HTMLDivElement | null>;
  formState: SoftGrnFormStateProps;
  sourceSection: SoftGrnSourceSectionProps;
  itemSection: SoftGrnItemSectionProps;
  actions: SoftGrnFormActions;
};

type DataFormMode =
  | typeof DATA_FORM_MODES.create
  | typeof DATA_FORM_MODES.update;

const GRN = LOCALE_KEYS.application.softGrn;
const CK = LOCALE_KEYS.common;

export function SoftGrnFormView({
  mode,
  pending,
  displayError,
  displayErrorRef,
  formState,
  sourceSection,
  itemSection,
  actions,
}: SoftGrnFormViewProps) {
  const isUpdateMode = mode === DATA_FORM_MODES.update;
  const { form, errors, touched } = formState;
  const {
    recordDetail,
    replacementOrderDetailLoading,
    replacementOrdersLoading,
    recordsLoading,
    availableRecordOptions,
    replacementOrderOptions,
    selectedRecord,
    selectedReplacementOrder,
    shouldShowRecordSelect,
    shouldShowRecordClearButton,
    shouldShowReplacementOrderSelect,
    shouldShowReplacementOrderClearButton,
    hasSourceSelection,
    isRecordSource,
    isReplacementOrderSource,
    importedTotalAmount,
  } = sourceSection;
  const {
    currentItemCategory,
    sketchDetail,
    canViewFabricDetail,
    sketchFabricDetailState,
    sketchFabrics,
    materials,
    products,
    materialWarehouses,
    productWarehouses,
    itemErrors,
    itemTouched,
  } = itemSection;
  const {
    onSubmit,
    onTitleChange,
    onRecordSelectChange,
    onReplacementOrderChange,
    onClearRecordSelection,
    onClearReplacementOrderSelection,
    onBlur,
    onItemUpdate,
    onItemSelect,
    onEnterCreateMode,
    onResetItem,
    onItemFieldChange,
    onItemBlur,
    onRemoveItem,
    onAddItem,
  } = actions;
  const sketchUi = sketchDetail
    ? mapSketchDetailDomainToUi(sketchDetail)
    : null;
  const defaultOpenSketchAccordion =
    mode === DATA_FORM_MODES.update
      ? APP_CONFIG.ui.accordion.softGrnUpdateSketchDefaultOpen
      : APP_CONFIG.ui.accordion.softGrnCreateSketchDefaultOpen;

  return (
    <form className={styles["soft-grn-form"]} onSubmit={onSubmit} noValidate>
      {displayError && (
        <div ref={displayErrorRef} tabIndex={-1}>
          <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
        </div>
      )}

      <Card>
        <DetailGrid>
          {shouldShowRecordSelect && (
            <SelectFormField<string>
              id="recordId"
              label={translateKey(GRN.labels.record)}
              message={translateKey(GRN.labels.onlyApprovedRecord)}
              options={availableRecordOptions}
              value={selectedRecord}
              onChange={onRecordSelectChange}
              error={touched.recordId ? errors.recordId : undefined}
              selectProps={{
                onBlur: onBlur("recordId"),
                isLoading: recordsLoading,
                isDisabled: isUpdateMode || isReplacementOrderSource,
                placeholder: recordsLoading
                  ? translateKey(CK.loading)
                  : translateKey(GRN.labels.selectRecordPlaceholder),
              }}
              span={2}
              fullWidth
            />
          )}

          {!isUpdateMode && shouldShowRecordClearButton && (
            <div className={styles.clearSourceAction}>
              <Button
                type="button"
                variant={BUTTON_VARIANTS.ghost}
                onClick={() => {
                  void onClearRecordSelection();
                }}
                disabled={pending}
              >
                {translateKey(CK.clearSelectionAction)}
              </Button>
            </div>
          )}

          {shouldShowReplacementOrderSelect && (
            <SelectFormField<string>
              id="replacementOrderId"
              label={translateKey(GRN.labels.replacementOrder)}
              message={translateKey(GRN.labels.onlyApprovedReplacementOrder)}
              options={replacementOrderOptions}
              value={selectedReplacementOrder}
              onChange={onReplacementOrderChange}
              error={
                touched.replacementOrderId
                  ? errors.replacementOrderId
                  : undefined
              }
              selectProps={{
                onBlur: onBlur("replacementOrderId"),
                isLoading:
                  replacementOrdersLoading || replacementOrderDetailLoading,
                isDisabled: isUpdateMode,
                placeholder: replacementOrdersLoading
                  ? translateKey(CK.loading)
                  : translateKey(GRN.labels.selectReplacementOrderPlaceholder),
              }}
              span={2}
              fullWidth
            />
          )}

          {!isUpdateMode && shouldShowReplacementOrderClearButton && (
            <div className={styles.clearSourceAction}>
              <Button
                type="button"
                variant={BUTTON_VARIANTS.ghost}
                onClick={() => {
                  void onClearReplacementOrderSelection();
                }}
                disabled={pending}
              >
                {translateKey(CK.clearSelectionAction)}
              </Button>
            </div>
          )}

          <FormField
            id="title"
            label={translateKey(GRN.labels.title)}
            value={form.title}
            onChange={onTitleChange}
            onBlur={onBlur("title")}
            error={touched.title ? errors.title : undefined}
            disabled={!hasSourceSelection}
            span={2}
            required
          />

          {recordDetail?.technicalSketch && (
            <DetailField
              label={translateKey(GRN.labels.sketch)}
              value={recordDetail.technicalSketch.name}
              span={2}
            />
          )}

          {isRecordSource &&
            typeof recordDetail?.paymentAmount === "number" && (
              <DetailField
                label={translateKey(GRN.labels.recordPaymentAmount)}
                value={formatVnd(recordDetail.paymentAmount)}
                span={2}
              />
            )}

          {hasSourceSelection && (
            <DetailField
              label={translateKey(GRN.labels.totalImportedAmount)}
              value={formatVnd(importedTotalAmount)}
              span={2}
            />
          )}
        </DetailGrid>
      </Card>

      {sketchUi && (
        <SketchDetailAccordion
          sketchUi={sketchUi}
          canViewFabricDetail={canViewFabricDetail}
          defaultOpen={defaultOpenSketchAccordion}
          fabricDetailState={sketchFabricDetailState}
        />
      )}

      {hasSourceSelection && (
        <Card>
          <SoftGrnItemSubList
            items={form.items}
            itemCategory={currentItemCategory}
            sketchQualify={sketchDetail?.qualify}
            sketchFabrics={sketchFabrics}
            materials={materials}
            products={products}
            materialWarehouses={materialWarehouses}
            productWarehouses={productWarehouses}
            itemErrors={itemErrors}
            itemTouched={itemTouched}
            onItemUpdate={onItemUpdate}
            onItemSelect={onItemSelect}
            onEnterCreateMode={onEnterCreateMode}
            onReset={onResetItem}
            onFieldChange={onItemFieldChange}
            onBlur={onItemBlur}
            onRemove={onRemoveItem}
            onAddItem={onAddItem}
            error={touched.items ? errors.items : undefined}
            pending={pending}
            disabled={!hasSourceSelection}
            readOnly={isReplacementOrderSource}
          />
        </Card>
      )}

      <div className={styles.submitSection}>
        <SubmitActionButton loading={pending}>
          {mode === DATA_FORM_MODES.create
            ? translateKey(GRN.pages.create)
            : translateKey(CK.saveChanges)}
        </SubmitActionButton>
      </div>
    </form>
  );
}
