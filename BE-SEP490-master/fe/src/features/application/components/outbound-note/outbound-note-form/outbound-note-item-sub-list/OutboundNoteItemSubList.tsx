import { useMemo, type ChangeEvent } from "react";
import { AddRowButton } from "@/components/composite/buttons/add-row-button";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type OutboundNoteItemRowFormData } from "@/features/application/entities/outbound-note";
import { type ItemCategoryDto, type ItemTableDomain } from "@/entities/item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui/breakpoint";
import { OutboundNoteItemTable } from "./OutboundNoteItemTable";
import { OutboundNoteItemCard } from "./outbound-note-item-card";
import styles from "./OutboundNoteItemSubList.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;

type OutboundNoteItemSubListProps = {
  items: OutboundNoteItemRowFormData[];
  allItems: ItemTableDomain[];
  itemCategory: ItemCategoryDto | "";
  itemErrors: FieldErrors<OutboundNoteItemRowFormData>[];
  itemTouched: FieldTouched<OutboundNoteItemRowFormData>[];
  onItemSelect: (index: number, item: ItemTableDomain | null) => void;
  onItemUpdate: (index: number, data: OutboundNoteItemRowFormData) => void;
  onFieldChange: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => () => void;
  onRemove: (index: number) => void;
  onAddItem: () => void;
  error?: string;
  pending?: boolean;
  disabled?: boolean;
};

export function OutboundNoteItemSubList({
  items,
  allItems,
  itemCategory,
  itemErrors,
  itemTouched,
  onItemSelect,
  onItemUpdate,
  onFieldChange,
  onBlur,
  onRemove,
  onAddItem,
  error,
  pending = false,
  disabled = false,
}: OutboundNoteItemSubListProps) {
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();

  const selectedItemIds = useMemo(
    () =>
      items
        .map((item) => item.itemId)
        .filter((id): id is string => Boolean(id)),
    [items],
  );

  return (
    <div className={styles.container}>
      <Heading level={5} className={styles.sectionTitle}>
        {translateKey(OBN.labels.items)}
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
            <OutboundNoteItemCard
              key={index}
              index={index}
              item={item}
              allItems={allItems}
              itemCategory={itemCategory}
              selectedItemIds={selectedItemIds}
              errors={itemErrors[index]}
              onItemUpdate={onItemUpdate}
              onRemove={onRemove}
              pending={pending}
              disabled={disabled}
            />
          ))}
        </>
      ) : (
        <div className={styles.tableViewport}>
          <OutboundNoteItemTable
            items={items}
            allItems={allItems}
            itemCategory={itemCategory}
            selectedItemIds={selectedItemIds}
            itemErrors={itemErrors}
            itemTouched={itemTouched}
            onItemSelect={onItemSelect}
            onFieldChange={onFieldChange}
            onBlur={onBlur}
            onRemove={onRemove}
            pending={pending}
            disabled={disabled}
          />
        </div>
      )}

      <div className={styles.addButtonRow}>
        <AddRowButton
          label={translateKey(OBN.labels.addItem)}
          onClick={onAddItem}
          disabled={pending || disabled}
          iconOnly={showIconButton}
        />
      </div>
    </div>
  );
}
