import { useEffect, useMemo, useState } from "react";
import { type OutboundNoteItemRowFormData } from "@/features/application/entities/outbound-note";
import {
  ITEM_STATUS,
  type ItemCategoryDto,
  type ItemTableDomain,
} from "@/entities/item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import styles from "./OutboundNoteItemEditModal.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;
const MSG = LOCALE_KEYS.messages;

function buildRowErrors(
  item: OutboundNoteItemRowFormData,
  allItems: ItemTableDomain[],
  isTestCategory: boolean,
): FieldErrors<OutboundNoteItemRowFormData> {
  const errors: FieldErrors<OutboundNoteItemRowFormData> = {};

  if (!item.itemId) {
    errors.itemId = translateKey(OBN.errors.invalidItems);
  }

  const selectedItem = allItems.find(
    (candidate) => candidate.id === item.itemId,
  );
  const currentQty = selectedItem
    ? isTestCategory
      ? selectedItem.sampleQuantity
      : selectedItem.quantity
    : 0;

  if (!item.exportedQuantity || item.exportedQuantity <= 0) {
    errors.exportedQuantity = translateKey(OBN.errors.invalidData);
  } else if (item.exportedQuantity > currentQty) {
    errors.exportedQuantity = translateKey(OBN.errors.invalidData);
  }

  return errors;
}

type OutboundNoteItemEditModalProps = {
  open: boolean;
  index: number;
  initialData: OutboundNoteItemRowFormData;
  allItems: ItemTableDomain[];
  itemCategory: ItemCategoryDto | "";
  selectedItemIds: string[];
  onSave: (data: OutboundNoteItemRowFormData) => void;
  onClose: () => void;
  disabled?: boolean;
};

export function OutboundNoteItemEditModal({
  open,
  index,
  initialData,
  allItems,
  itemCategory,
  selectedItemIds,
  onSave,
  onClose,
  disabled = false,
}: OutboundNoteItemEditModalProps) {
  const [localData, setLocalData] =
    useState<OutboundNoteItemRowFormData>(initialData);
  const [errors, setErrors] = useState<
    FieldErrors<OutboundNoteItemRowFormData>
  >({});
  const [touched, setTouched] = useState<
    FieldTouched<OutboundNoteItemRowFormData>
  >({});
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const isFullScreen = useModalFullScreen();
  const isDirty = JSON.stringify(localData) !== JSON.stringify(initialData);
  const isTestCategory =
    itemCategory === "TEST_MATERIAL" || itemCategory === "TEST_PRODUCT";

  function getAvailableQuantity(itemDomain: ItemTableDomain): number {
    return isTestCategory ? itemDomain.sampleQuantity : itemDomain.quantity;
  }

  useEffect(() => {
    if (!open) return;
    setLocalData(initialData);
    setErrors({});
    setTouched({});
    setShowCloseConfirm(false);
  }, [initialData, open]);

  const itemOptions = useMemo<SelectOption<string>[]>(
    () =>
      allItems
        .filter(
          (item) =>
            item.id === localData.itemId ||
            (item.itemStatus === ITEM_STATUS.active &&
              getAvailableQuantity(item) > 0 &&
              !selectedItemIds.includes(item.id)),
        )
        .map((item) => ({
          value: item.id,
          label: `${item.code} - ${item.name}`,
        })),
    [allItems, localData.itemId, selectedItemIds],
  );

  const selectedItem =
    allItems.find((item) => item.id === localData.itemId) ?? null;
  const currentQuantity = selectedItem ? getAvailableQuantity(selectedItem) : 0;
  const remainingQuantity = currentQuantity - (localData.exportedQuantity || 0);
  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  function validate(nextData: OutboundNoteItemRowFormData) {
    const nextErrors = buildRowErrors(nextData, allItems, isTestCategory);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleItemChange(option: SelectOption<string> | null) {
    const nextData = {
      itemId: option?.value ?? "",
      exportedQuantity: 0,
    };
    setLocalData(nextData);
    if (touched.itemId || touched.exportedQuantity) {
      validate(nextData);
    }
  }

  function handleQuantityChange(e: React.ChangeEvent<HTMLInputElement>) {
    const rawValue = Number(e.target.value);
    const nextValue = Number.isNaN(rawValue) ? 0 : rawValue;
    const nextData = { ...localData, exportedQuantity: nextValue };
    setLocalData(nextData);
    if (touched.exportedQuantity) {
      validate(nextData);
    }
  }

  function handleBlur(field: keyof OutboundNoteItemRowFormData) {
    return () => {
      const nextTouched = { ...touched, [field]: true };
      setTouched(nextTouched);
      validate(localData);
    };
  }

  function handleSave() {
    const nextTouched = { itemId: true, exportedQuantity: true };
    setTouched(nextTouched);

    const sanitizedData = {
      ...localData,
      exportedQuantity: Math.min(
        Math.max(localData.exportedQuantity || 0, 0),
        currentQuantity,
      ),
    };

    if (!validate(sanitizedData)) {
      return;
    }

    onSave(sanitizedData);
    onClose();
  }

  function handleRequestClose() {
    if (isDirty) {
      setShowCloseConfirm(true);
      return;
    }

    onClose();
  }

  return (
    <>
      <Modal
        open={open}
        onClose={handleRequestClose}
        title={`${translateKey(OBN.labels.items)} #${index + 1}`}
        width={MODAL_WIDTH.md}
        fullScreen={isFullScreen}
      >
        <div className={styles.form}>
          <SelectFormField<string>
            id={`item-edit-${index}`}
            label={translateKey(OBN.labels.items)}
            message={translateKey(OBN.labels.onlyActiveItemsWithStock)}
            value={
              localData.itemId
                ? (itemOptions.find(
                    (option) => option.value === localData.itemId,
                  ) ?? null)
                : null
            }
            options={itemOptions}
            onChange={handleItemChange}
            error={touched.itemId ? errors.itemId : undefined}
            noOptionsMessage={() =>
              translateKey(OBN.labels.onlyActiveItemsWithStock)
            }
            selectProps={{
              menuPortalTarget,
              isDisabled: disabled,
              placeholder: translateKey(OBN.labels.selectItemPlaceholder),
            }}
            fullWidth
          />

          <FormField
            id={`exportedQuantity-edit-${index}`}
            label={translateKey(OBN.labels.exportedQuantity)}
            type="number"
            min={1}
            max={currentQuantity}
            value={localData.exportedQuantity || ""}
            onChange={handleQuantityChange}
            onBlur={handleBlur("exportedQuantity")}
            error={
              touched.exportedQuantity ? errors.exportedQuantity : undefined
            }
            disabled={disabled || !localData.itemId}
            required
          />

          <DetailGrid>
            <DetailField
              label={translateKey(OBN.labels.currentQuantity)}
              value={String(currentQuantity)}
            />
            <DetailField
              label={translateKey(OBN.labels.remainingQuantity)}
              value={String(remainingQuantity)}
            />
          </DetailGrid>

          <div className={styles.footer}>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleRequestClose}
              disabled={disabled}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button type="button" onClick={handleSave} disabled={disabled}>
              {translateKey(CK.saveChanges)}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={showCloseConfirm}
        onClose={() => setShowCloseConfirm(false)}
        title={translateKey(MSG.navigation.leaveWarningTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(MSG.navigation.leaveWarningMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              onClick={() => setShowCloseConfirm(false)}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              type="button"
              variant={BUTTON_VARIANTS.danger}
              onClick={() => {
                setShowCloseConfirm(false);
                onClose();
              }}
            >
              {translateKey(MSG.navigation.leaveAction)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
