import { useMemo, type ChangeEvent } from "react";
import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnItemFormData,
} from "@/features/application/entities/soft-grn";
import { type ItemTableDomain, type ItemCategory } from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui/breakpoint";
import { SoftGrnItemTable } from "./soft-grn-item-table";
import { SoftGrnItemCard } from "./soft-grn-item-card";
import styles from "./SoftGrnItemSubList.module.css";

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;

type SoftGrnItemSubListProps = {
  items: SoftGrnItemFormData[];
  itemCategory: ItemCategory;
  sketchQualify?: string;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  itemErrors: FieldErrors<SoftGrnItemFormData>[];
  itemTouched: FieldTouched<SoftGrnItemFormData>[];
  onItemUpdate: (index: number, data: SoftGrnItemFormData) => void;
  onItemSelect: (index: number, item: ItemTableDomain | null) => void;
  onEnterCreateMode: (index: number) => void;
  onReset: (index: number) => void;
  onFieldChange: (
    index: number,
    field: keyof SoftGrnItemFormData,
  ) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => void;
  onBlur: (index: number, field: keyof SoftGrnItemFormData) => () => void;
  onRemove: (index: number) => void;
  onAddItem: () => void;
  error?: string;
  pending?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
};

export function SoftGrnItemSubList({
  items,
  itemCategory,
  sketchQualify,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  itemErrors,
  itemTouched,
  onItemUpdate,
  onItemSelect,
  onEnterCreateMode,
  onReset,
  onFieldChange,
  onBlur,
  onRemove,
  onAddItem,
  error,
  pending = false,
  disabled = false,
  readOnly = false,
}: SoftGrnItemSubListProps) {
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();
  const selectedExistingItemIds = useMemo(
    () =>
      items
        .map((item) => item.itemId)
        .filter((itemId): itemId is string => typeof itemId === "string"),
    [items],
  );

  return (
    <div className={styles.container}>
      <Heading level={5} className={styles.sectionTitle}>
        {translateKey(GRN.labels.items)}
      </Heading>
      {error && (
        <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.danger}>
          {error}
        </Text>
      )}

      {showCardView ? (
        <>
          {items.length === 0 && (
            <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
              {translateKey(CK.noData)}
            </Text>
          )}
          {items.map((item, index) => (
            <SoftGrnItemCard
              key={index}
              index={index}
              item={item}
              itemCategory={itemCategory}
              sketchFabrics={sketchFabrics}
              materials={materials}
              products={products}
              materialWarehouses={materialWarehouses}
              productWarehouses={productWarehouses}
              selectedExistingItemIds={selectedExistingItemIds}
              errors={itemErrors[index]}
              onItemUpdate={(data) => onItemUpdate(index, data)}
              onRemove={() => onRemove(index)}
              pending={pending || disabled || readOnly}
            />
          ))}
        </>
      ) : (
        <div className={styles.tableViewport}>
          <SoftGrnItemTable
            items={items}
            selectedExistingItemIds={selectedExistingItemIds}
            itemCategory={itemCategory}
            sketchQualify={sketchQualify}
            sketchFabrics={sketchFabrics}
            materials={materials}
            products={products}
            materialWarehouses={materialWarehouses}
            productWarehouses={productWarehouses}
            itemErrors={itemErrors}
            itemTouched={itemTouched}
            onItemSelect={onItemSelect}
            onEnterCreateMode={onEnterCreateMode}
            onReset={onReset}
            onFieldChange={onFieldChange}
            onBlur={onBlur}
            readOnly={readOnly}
            onRemove={onRemove}
            pending={pending}
            disabled={disabled}
          />
        </div>
      )}

      <div className={styles.addButtonRow}>
        <AddRowButton
          label={translateKey(GRN.labels.addItem)}
          onClick={onAddItem}
          disabled={pending || disabled || readOnly}
          iconOnly={showIconButton}
        />
      </div>
    </div>
  );
}
