import { useMemo, useState } from "react";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { TableItemCard } from "@/components/composite/table-card-list";
import { useDisclosure } from "@/hooks/ui";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { type OutboundNoteItemRowFormData } from "@/features/application/entities/outbound-note";
import { type ItemCategoryDto, type ItemTableDomain } from "@/entities/item";
import { type FieldErrors } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { OutboundNoteItemEditModal } from "./outbound-note-item-edit-modal/OutboundNoteItemEditModal";
import styles from "./OutboundNoteItemCard.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;
const MSG = LOCALE_KEYS.messages;
const INV = LOCALE_KEYS.inventory;

type OutboundNoteItemCardProps = {
  index: number;
  item: OutboundNoteItemRowFormData;
  allItems: ItemTableDomain[];
  itemCategory: ItemCategoryDto | "";
  selectedItemIds: string[];
  errors?: FieldErrors<OutboundNoteItemRowFormData>;
  onItemUpdate: (index: number, data: OutboundNoteItemRowFormData) => void;
  onRemove: (index: number) => void;
  pending?: boolean;
  disabled?: boolean;
};

export function OutboundNoteItemCard({
  index,
  item,
  allItems,
  itemCategory,
  selectedItemIds,
  errors,
  onItemUpdate,
  onRemove,
  pending = false,
  disabled = false,
}: OutboundNoteItemCardProps) {
  const { open, openFn, closeFn } = useDisclosure();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const isTestCategory =
    itemCategory === "TEST_MATERIAL" || itemCategory === "TEST_PRODUCT";

  const selectedItemDomain =
    allItems.find((it) => it.id === item.itemId) ?? null;
  const currentQuantity = selectedItemDomain
    ? isTestCategory
      ? selectedItemDomain.sampleQuantity
      : selectedItemDomain.quantity
    : 0;
  const remainingQuantity = currentQuantity - (item.exportedQuantity || 0);
  const itemLabel = selectedItemDomain
    ? `${selectedItemDomain.code} - ${selectedItemDomain.name}`
    : "-";

  const fields = useMemo(
    () => [
      {
        label: translateKey(OBN.labels.items),
        value: itemLabel,
      },
      {
        label: translateKey(INV.item.labels.warehouseName),
        value: selectedItemDomain?.warehouseName ?? "-",
      },
      {
        label: translateKey(OBN.labels.currentQuantity),
        value: String(currentQuantity),
      },
      {
        label: translateKey(OBN.labels.exportedQuantity),
        value: String(item.exportedQuantity || 0),
      },
      {
        label: translateKey(OBN.labels.remainingQuantity),
        value: String(remainingQuantity),
      },
    ],
    [
      currentQuantity,
      item.exportedQuantity,
      itemLabel,
      remainingQuantity,
      selectedItemDomain?.warehouseName,
    ],
  );

  function handleDeleteClick() {
    setShowDeleteConfirm(true);
  }

  function handleConfirmDelete() {
    setShowDeleteConfirm(false);
    onRemove(index);
  }

  function handleCancelDelete() {
    setShowDeleteConfirm(false);
  }

  const hasError = errors != null && Object.keys(errors).length > 0;
  const firstErrorMessage = errors
    ? Object.values(errors).find((value): value is string => Boolean(value))
    : undefined;

  return (
    <>
      <TableItemCard
        title={`${translateKey(OBN.labels.items)} #${index + 1}`}
        fields={fields}
        action={
          <div className={styles.actionWrapper}>
            <div
              className={`${styles.actions}${hasError ? ` ${styles.hasError}` : ""}`}
            >
              <Button
                type="button"
                onClick={openFn}
                disabled={pending || disabled}
              >
                {translateKey(CK.updateAction)}
              </Button>
              <Button
                type="button"
                variant={BUTTON_VARIANTS.danger}
                onClick={handleDeleteClick}
                disabled={pending || disabled}
              >
                {translateKey(MSG.system.deleteAction)}
              </Button>
            </div>
            {firstErrorMessage && (
              <Text textSize={TEXT_SIZES.sm} className={styles.errorText}>
                {firstErrorMessage}
              </Text>
            )}
          </div>
        }
      />

      <OutboundNoteItemEditModal
        open={open}
        index={index}
        initialData={item}
        allItems={allItems}
        itemCategory={itemCategory}
        selectedItemIds={selectedItemIds}
        onSave={(data) => onItemUpdate(index, data)}
        onClose={closeFn}
        disabled={pending || disabled}
      />

      <Modal
        open={showDeleteConfirm}
        onClose={handleCancelDelete}
        title={translateKey(OBN.confirm.deleteItemTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(OBN.confirm.deleteItemMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleCancelDelete}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              variant={BUTTON_VARIANTS.danger}
              onClick={handleConfirmDelete}
            >
              {translateKey(MSG.system.deleteAction)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
