import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { type OutboundNoteFormData } from "@/features/application/entities/outbound-note";
import { type DataFormProps } from "@/types";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ItemCategoryDto, type ItemTableDomain } from "@/entities/item";
import {
  type OutboundNoteCreateContextHardGrnDomain,
  type OutboundNoteCreateContextQcDomain,
} from "@/features/application/entities/outbound-note";
import {
  useOutboundNoteForm,
  ITEM_CATEGORY_OPTIONS,
} from "@/features/application/hooks/outbound-note";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import { OutboundNoteItemSubList } from "./outbound-note-item-sub-list";
import { APP_CONFIG } from "@/data/config/app.config";
import styles from "./OutboundNoteForm.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;
const MSG = LOCALE_KEYS.messages;

type OutboundNoteFormProps = DataFormProps<OutboundNoteFormData> & {
  onDirtyChange?: (isDirty: boolean) => void;
  hardGrns: OutboundNoteCreateContextHardGrnDomain[];
  qcs: OutboundNoteCreateContextQcDomain[];
  products: ItemTableDomain[];
  sampleProducts: ItemTableDomain[];
  materials: ItemTableDomain[];
  sampleMaterials: ItemTableDomain[];
  contextLoading?: boolean;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
};

export function OutboundNoteForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
  hardGrns,
  qcs,
  products,
  sampleProducts,
  materials,
  sampleMaterials,
  contextLoading = false,
  sketchFabricDetailState,
}: OutboundNoteFormProps) {
  const {
    form,
    errors,
    touched,
    itemErrors,
    itemTouched,
    allItems,
    itemsLoading,
    hardGrnOptions,
    hardGrnsLoading,
    qcOptions,
    qcsLoading,
    sketchLoading,
    sketchUi,
    canAddItems,
    selectedCategory,
    selectedHardGrn,
    selectedQc,
    isUpdateMode,
    showCategoryConfirm,
    handleConfirmCategoryChange,
    handleCancelCategoryChange,
    handleFieldChange,
    handleBlur,
    handleNoteChange,
    handleCategoryChange,
    handleHardGrnChange,
    handleQcChange,
    handleItemSelect,
    handleItemFieldChange,
    handleItemBlur,
    handleItemUpdate,
    handleAddItem,
    handleRemoveItem,
    handleSubmit,
  } = useOutboundNoteForm({
    mode,
    initialValues,
    onSubmit,
    pending,
    apiError,
    onClearApiError,
    onDirtyChange,
    hardGrns,
    qcs,
    products,
    sampleProducts,
    materials,
    sampleMaterials,
    contextLoading,
  });

  return (
    <>
      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}

      <form
        className={styles.outboundNoteForm}
        onSubmit={handleSubmit}
        noValidate
      >
        {/* Top-level items alert */}
        {touched.items && errors.items && (
          <Alert variant={ALERT_VARIANTS.error}>{errors.items}</Alert>
        )}

        {/* Section A: Info */}
        <Card>
          <DetailGrid>
            <FormField
              id="title"
              label={translateKey(OBN.labels.title)}
              value={form.title}
              onChange={handleFieldChange("title")}
              onBlur={handleBlur("title")}
              error={touched.title ? errors.title : undefined}
              disabled={pending}
              required
            />

            <SelectFormField<ItemCategoryDto>
              id="itemCategory"
              label={translateKey(OBN.labels.itemCategory)}
              value={selectedCategory}
              options={ITEM_CATEGORY_OPTIONS}
              onChange={handleCategoryChange}
              error={touched.itemCategory ? errors.itemCategory : undefined}
              selectProps={{
                isDisabled: pending || isUpdateMode,
                placeholder: translateKey(
                  OBN.labels.selectItemCategoryPlaceholder,
                ),
                isClearable: true,
              }}
              required
            />

            <RichTextareaFormField
              id="note"
              label={translateKey(OBN.labels.note)}
              value={form.note}
              onChange={handleNoteChange}
              span={2}
              fullWidth
              toolbarWrap
            />
          </DetailGrid>
        </Card>

        {/* Section B: Hard GRN select (MATERIAL only) */}
        {form.itemCategory === "MATERIAL" && (
          <Card title={translateKey(OBN.labels.hardGrn)}>
            <div className={styles.hardGrnSection}>
              <DetailGrid>
                <SelectFormField<string>
                  id="hardGrnId"
                  label={translateKey(OBN.labels.hardGrn)}
                  message={translateKey(OBN.labels.onlyApprovedHardGrn)}
                  value={selectedHardGrn}
                  options={hardGrnOptions}
                  onChange={handleHardGrnChange}
                  error={touched.hardGrnId ? errors.hardGrnId : undefined}
                  selectProps={{
                    isDisabled: pending || hardGrnsLoading || isUpdateMode,
                    isLoading: hardGrnsLoading,
                    placeholder: hardGrnsLoading
                      ? translateKey(CK.loading)
                      : translateKey(OBN.labels.selectHardGrnPlaceholder),
                  }}
                  required
                />
              </DetailGrid>

              {sketchLoading && (
                <Alert
                  variant={ALERT_VARIANTS.info}
                  className={styles.loadingNotice}
                  aria-live="polite"
                >
                  {translateKey(OBN.labels.loadingSketch)}
                </Alert>
              )}
            </div>
          </Card>
        )}

        {form.itemCategory === "TEST_MATERIAL" && (
          <Card title={translateKey(OBN.labels.qc)}>
            <div className={styles.hardGrnSection}>
              <DetailGrid>
                <SelectFormField<string>
                  id="qcId"
                  label={translateKey(OBN.labels.qc)}
                  message={translateKey(OBN.labels.onlyApprovedQc)}
                  value={selectedQc}
                  options={qcOptions}
                  onChange={handleQcChange}
                  error={touched.qcId ? errors.qcId : undefined}
                  selectProps={{
                    isDisabled: pending || qcsLoading || isUpdateMode,
                    isLoading: qcsLoading,
                    placeholder: qcsLoading
                      ? translateKey(CK.loading)
                      : translateKey(OBN.labels.selectQcPlaceholder),
                  }}
                  required
                />
              </DetailGrid>

              {sketchLoading && (
                <Alert
                  variant={ALERT_VARIANTS.info}
                  className={styles.loadingNotice}
                  aria-live="polite"
                >
                  {translateKey(OBN.labels.loadingSketch)}
                </Alert>
              )}
            </div>
          </Card>
        )}

        {/* Section B2: Sketch detail (MATERIAL, only when GRN is resolved) */}
        {(form.itemCategory === "MATERIAL" ||
          form.itemCategory === "TEST_MATERIAL") &&
          sketchUi && (
            <SketchDetailAccordion
              sketchUi={sketchUi}
              defaultOpen={
                APP_CONFIG.ui.accordion.outboundNoteFormSketchDefaultOpen
              }
              fabricDetailState={sketchFabricDetailState}
            />
          )}

        {/* Section C: Items */}
        {canAddItems && (
          <Card>
            <OutboundNoteItemSubList
              items={form.items}
              allItems={allItems}
              itemCategory={form.itemCategory}
              itemErrors={itemErrors}
              itemTouched={itemTouched}
              onItemSelect={handleItemSelect}
              onItemUpdate={handleItemUpdate}
              onFieldChange={handleItemFieldChange}
              onBlur={handleItemBlur}
              onRemove={handleRemoveItem}
              onAddItem={handleAddItem}
              error={touched.items ? errors.items : undefined}
              pending={pending || itemsLoading}
              disabled={pending}
            />
          </Card>
        )}

        <div className={styles.submitSection}>
          <SubmitActionButton loading={pending}>
            {translateKey(isUpdateMode ? OBN.pages.update : OBN.pages.create)}
          </SubmitActionButton>
        </div>
      </form>

      <Modal
        open={showCategoryConfirm}
        onClose={handleCancelCategoryChange}
        title={translateKey(OBN.confirm.changeCategoryTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(OBN.confirm.changeCategoryMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleCancelCategoryChange}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              variant={BUTTON_VARIANTS.danger}
              onClick={handleConfirmCategoryChange}
            >
              {translateKey(MSG.system.confirm)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
