import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnItemFormData,
  isSoftGrnItemFieldReadonly,
} from "@/features/application/entities/soft-grn";
import {
  type ItemCategory,
  type ItemTableDomain,
  isItemMaterialCategory,
  isItemTestCategory,
} from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
} from "@/components/composite/button";
import {
  FormField,
  INPUT_FORMATS,
} from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { Collapsible } from "@/components/composite/collapsible";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import {
  Divider,
  DIVIDER_ORIENTATION,
  DIVIDER_SIZE,
  DIVIDER_THICKNESS,
} from "@/components/ui/divider";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatVnd } from "@/utils/currency.util";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useSoftGrnItemEditModal } from "@/features/application/hooks/soft-grn/useSoftGrnItemEditModal";
import styles from "./SoftGrnItemEditModal.module.css";
import { DetailGrid } from "@/components/composite/detail";

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;
const MSG = LOCALE_KEYS.messages;
const INV = LOCALE_KEYS.inventory;

type SoftGrnItemEditModalProps = {
  open: boolean;
  index: number;
  initialData: SoftGrnItemFormData;
  itemCategory: ItemCategory;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  selectedExistingItemIds: string[];
  onSave: (data: SoftGrnItemFormData) => void;
  onClose: () => void;
  disabled?: boolean;
};

export function SoftGrnItemEditModal({
  open,
  index,
  initialData,
  itemCategory,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  selectedExistingItemIds,
  onSave,
  onClose,
  disabled = false,
}: SoftGrnItemEditModalProps) {
  const {
    localData,
    errors,
    touched,
    showConfirm,
    handleConfirm,
    handleCancelConfirm,
    isCreateMode,
    isExistingMode,
    itemOptions,
    warehouseOptions,
    fabricOptions,
    selectedItem,
    selectedWarehouse,
    selectedFabric,
    itemsLoading,
    warehousesLoading,
    handleItemSelectChange,
    handleFabricChange,
    handleWarehouseChange,
    handleFieldChange,
    handleBlur,
    handleEnterCreateMode,
    handleCancelCreate,
    handleSave,
    handleRequestClose,
  } = useSoftGrnItemEditModal({
    initialData,
    index,
    itemCategory,
    sketchFabrics,
    materials,
    products,
    materialWarehouses,
    productWarehouses,
    selectedExistingItemIds,
    onSave,
    onClose,
  });

  const isFullScreen = useModalFullScreen();
  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;
  const shouldShowWarehouse =
    !isItemTestCategory(localData.itemCategory) || localData.itemId === null;

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`${translateKey(GRN.labels.items)} #${index + 1}`}
        width={MODAL_WIDTH.lg}
        fullScreen={isFullScreen}
        closeOnEscape={false}
        closeOnOverlayClick={false}
      >
        <div className={styles.form}>
          <div className={styles.sectionHeader}>
            <Heading level={6}>{translateKey(GRN.labels.items)}</Heading>
          </div>

          {/* Show item selector whenever create-new mode is not active. */}
          {!isCreateMode && (
            <SelectFormField<string>
              id={`item-edit-${index}-item`}
              label={translateKey(GRN.labels.items)}
              options={itemOptions}
              value={selectedItem}
              onChange={handleItemSelectChange}
              error={touched.itemId ? errors.itemId : undefined}
              selectProps={{
                isLoading: itemsLoading,
                isDisabled: disabled || isCreateMode,
                placeholder: itemsLoading
                  ? translateKey(CK.loading)
                  : translateKey(GRN.labels.selectItemPlaceholder),
                onBlur: handleBlur("itemId"),
                menuPortalTarget,
                menuPosition: "fixed",
              }}
              required
              fullWidth
            />
          )}

          {isExistingMode && (
            <>
              <FormField
                id={`item-edit-${index}-code-display`}
                label={translateKey(INV.item.labels.code)}
                value={localData.code}
                disabled
              />

              <FormField
                id={`item-edit-${index}-name-display`}
                label={translateKey(INV.item.labels.name)}
                value={localData.name}
                disabled
              />

              <FormField
                id={`item-edit-${index}-sku-display`}
                label={translateKey(INV.item.labels.skuCode)}
                value={localData.skuCode}
                disabled
              />

              {shouldShowWarehouse && (
                <FormField
                  id={`item-edit-${index}-warehouse-display`}
                  label={translateKey(INV.item.labels.warehouseId)}
                  value={selectedWarehouse?.label ?? ""}
                  disabled
                />
              )}
            </>
          )}

          <Collapsible
            open={isCreateMode}
            onOpenChange={(open) => {
              if (!open) handleCancelCreate();
            }}
          >
            <Collapsible.Content unmountOnClose>
              <div className={styles.createFormContent}>
                <FormField
                  id={`item-edit-${index}-code`}
                  label={translateKey(INV.item.labels.code)}
                  value={localData.code}
                  onChange={handleFieldChange("code")}
                  onBlur={handleBlur("code")}
                  error={touched.code ? errors.code : undefined}
                  disabled={
                    disabled ||
                    isSoftGrnItemFieldReadonly(localData.itemId, "code")
                  }
                />

                <FormField
                  id={`item-edit-${index}-name`}
                  label={translateKey(INV.item.labels.name)}
                  value={localData.name}
                  onChange={handleFieldChange("name")}
                  onBlur={handleBlur("name")}
                  error={touched.name ? errors.name : undefined}
                  disabled={
                    disabled ||
                    isSoftGrnItemFieldReadonly(localData.itemId, "name")
                  }
                />

                <FormField
                  id={`item-edit-${index}-skuCode`}
                  label={translateKey(INV.item.labels.skuCode)}
                  value={localData.skuCode}
                  onChange={handleFieldChange("skuCode")}
                  onBlur={handleBlur("skuCode")}
                  error={touched.skuCode ? errors.skuCode : undefined}
                  disabled={
                    disabled ||
                    isSoftGrnItemFieldReadonly(localData.itemId, "skuCode")
                  }
                />

                {shouldShowWarehouse && (
                  <SelectFormField<string>
                    id={`item-edit-${index}-warehouse`}
                    label={translateKey(GRN.labels.selectWarehousePlaceholder)}
                    options={warehouseOptions}
                    value={selectedWarehouse}
                    onChange={handleWarehouseChange}
                    error={touched.warehouseId ? errors.warehouseId : undefined}
                    selectProps={{
                      isDisabled:
                        disabled ||
                        isSoftGrnItemFieldReadonly(
                          localData.itemId,
                          "warehouseId",
                        ),
                      onBlur: handleBlur("warehouseId"),
                      isLoading: warehousesLoading,
                      placeholder: translateKey(
                        GRN.labels.selectWarehousePlaceholder,
                      ),
                      menuPortalTarget,
                      menuPosition: "fixed",
                    }}
                    fullWidth
                  />
                )}
              </div>
            </Collapsible.Content>

            <div
              className={`${styles.createTriggerRow} ${
                isCreateMode ? styles.createTriggerRowInCreateMode : ""
              }`}
            >
              <Collapsible.Trigger asChild>
                <Button
                  type="button"
                  radius={BUTTON_RADIUS.full}
                  onClick={handleEnterCreateMode}
                  onMouseDown={(e) => e.preventDefault()}
                  disabled={disabled}
                  className={styles.createNewButton}
                >
                  <Icon
                    name={isCreateMode ? ICON_KEYS.close : ICON_KEYS.add}
                    className={styles.buttonIcon}
                  />
                  {isCreateMode
                    ? translateKey(LOCALE_KEYS.messages.system.cancel)
                    : translateKey(GRN.labels.addItem)}
                </Button>
              </Collapsible.Trigger>
            </div>
          </Collapsible>

          <Divider
            orientation={DIVIDER_ORIENTATION.horizontal}
            size={DIVIDER_SIZE.full}
            thickness={DIVIDER_THICKNESS.sm}
          />

          <div className={styles.sectionHeader}>
            <Heading level={6}>{translateKey(GRN.labels.itemCategory)}</Heading>
          </div>

          {isItemMaterialCategory(itemCategory) && (
            <>
              <SelectFormField<string>
                id={`item-edit-${index}-fabric`}
                label={translateKey(GRN.labels.fabricCategorySketch)}
                options={fabricOptions}
                value={selectedFabric}
                onChange={handleFabricChange}
                error={
                  touched.fabricCategorySketchId
                    ? errors.fabricCategorySketchId
                    : undefined
                }
                selectProps={{
                  isDisabled: disabled,
                  onBlur: handleBlur("fabricCategorySketchId"),
                  placeholder: translateKey(GRN.labels.selectFabricPlaceholder),
                  menuPortalTarget,
                  menuPosition: "fixed",
                }}
                fullWidth
              />
              <div className={styles.fabricQualifyBlock}>
                <Heading level={6} className={styles.fabricQualifyHeading}>
                  {translateKey(GRN.labels.sketchQualify)}
                </Heading>
                <RichTextDisplay
                  html={
                    sketchFabrics.find(
                      (f) => f.id === localData.fabricCategorySketchId,
                    )?.qualify
                  }
                  variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                  emptyFallback={translateKey(CK.noData)}
                  className={styles.fabricQualify}
                />
              </div>
            </>
          )}

          <FormField
            id={`item-edit-${index}-importedQuantity`}
            label={translateKey(GRN.labels.importedQuantity)}
            type="number"
            min={0}
            value={String(localData.importedQuantity)}
            onChange={handleFieldChange("importedQuantity")}
            onBlur={handleBlur("importedQuantity")}
            error={
              touched.importedQuantity ? errors.importedQuantity : undefined
            }
            disabled={disabled}
            required
          />

          <FormField
            id={`item-edit-${index}-unitPrice`}
            label={translateKey(GRN.labels.unitPrice)}
            min={0}
            value={String(localData.unitPrice)}
            onChange={handleFieldChange("unitPrice")}
            onBlur={handleBlur("unitPrice")}
            error={touched.unitPrice ? errors.unitPrice : undefined}
            disabled={disabled}
            required
            format={INPUT_FORMATS.money}
          />

          <DetailGrid>
            <DetailField
              label={translateKey(GRN.labels.total)}
              value={formatVnd(
                localData.unitPrice * localData.importedQuantity,
              )}
              span={2}
            />
          </DetailGrid>

          <div className={styles.footer}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleRequestClose}
              disabled={disabled}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button onClick={handleSave} disabled={disabled}>
              {translateKey(CK.saveChanges)}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={showConfirm}
        onClose={handleCancelConfirm}
        title={translateKey(MSG.navigation.leaveWarningTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(MSG.navigation.leaveWarningMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleCancelConfirm}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button variant={BUTTON_VARIANTS.danger} onClick={handleConfirm}>
              {translateKey(MSG.navigation.leaveAction)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
