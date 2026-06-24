import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnItemFormData,
} from "@/features/application/entities/soft-grn";
import {
  type ItemCategory,
  type ItemTableDomain,
  isItemMaterialCategory,
} from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import { type FieldErrors } from "@/types";
import { TableItemCard } from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { useDisclosure } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { SoftGrnItemEditModal } from "./soft-grn-item-edit-modal";
import styles from "./SoftGrnItemCard.module.css";

type SoftGrnItemCardProps = {
  index: number;
  item: SoftGrnItemFormData;
  itemCategory: ItemCategory;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  selectedExistingItemIds: string[];
  errors?: FieldErrors<SoftGrnItemFormData>;
  onItemUpdate: (data: SoftGrnItemFormData) => void;
  onRemove: () => void;
  pending?: boolean;
  disabled?: boolean;
};

const GRN = LOCALE_KEYS.application.softGrn;
const CK = LOCALE_KEYS.common;
const MSG = LOCALE_KEYS.messages;
const INV = LOCALE_KEYS.inventory;

export function SoftGrnItemCard({
  index,
  item,
  itemCategory,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  selectedExistingItemIds,
  errors,
  onItemUpdate,
  onRemove,
  pending = false,
  disabled = false,
}: SoftGrnItemCardProps) {
  const { open, openFn, closeFn } = useDisclosure();

  const fabricName =
    sketchFabrics.find((fabric) => fabric.id === item.fabricCategorySketchId)
      ?.name ?? "-";

  const itemLabel =
    item.itemId === null
      ? translateKey(GRN.labels.addItem)
      : typeof item.itemId === "string"
        ? `${item.code} - ${item.name}`
        : "-";

  const itemFieldLabel = isItemMaterialCategory(itemCategory)
    ? translateKey(INV.item.labels.categoryMaterial)
    : translateKey(INV.item.labels.categoryProduct);

  const fields = [
    {
      label: itemFieldLabel,
      value: itemLabel,
    },
    ...(isItemMaterialCategory(itemCategory)
      ? [
          {
            label: translateKey(GRN.labels.fabricCategorySketch),
            value: fabricName,
          },
        ]
      : []),
    {
      label: translateKey(GRN.labels.importedQuantity),
      value: String(item.importedQuantity),
    },
    {
      label: translateKey(GRN.labels.unitPrice),
      value: String(item.unitPrice),
    },
  ];

  const hasError = errors != null && Object.keys(errors).length > 0;
  const firstErrorMessage = errors
    ? Object.values(errors).find((value): value is string => Boolean(value))
    : undefined;

  return (
    <>
      <TableItemCard
        title={`${translateKey(GRN.labels.items)} #${index + 1}`}
        fields={fields}
        action={
          <div className={styles.actionWrapper}>
            <div
              className={`${styles.cardActions}${hasError ? ` ${styles.hasError}` : ""}`}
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
                className={styles.removeButton}
                onClick={onRemove}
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

      <SoftGrnItemEditModal
        open={open}
        index={index}
        initialData={item}
        itemCategory={itemCategory}
        sketchFabrics={sketchFabrics}
        materials={materials}
        products={products}
        materialWarehouses={materialWarehouses}
        productWarehouses={productWarehouses}
        selectedExistingItemIds={selectedExistingItemIds}
        onSave={onItemUpdate}
        onClose={closeFn}
        disabled={pending || disabled}
      />
    </>
  );
}
