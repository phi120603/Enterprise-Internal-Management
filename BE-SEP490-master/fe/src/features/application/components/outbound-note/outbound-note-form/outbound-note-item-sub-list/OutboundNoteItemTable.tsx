import { useState, useMemo, type ChangeEvent } from "react";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type OutboundNoteItemRowFormData } from "@/features/application/entities/outbound-note";
import {
  ITEM_STATUS,
  type ItemCategoryDto,
  type ItemTableDomain,
} from "@/entities/item";
import { type FieldErrors, type FieldTouched } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { OUTBOUND_NOTE_ITEM_TABLE_COLUMNS } from "./outboundNoteItemTable.columns";
import styles from "./OutboundNoteItemTable.module.css";

const CK = LOCALE_KEYS.common;
const OBN = LOCALE_KEYS.application.outboundNote;
const MSG = LOCALE_KEYS.messages;
const INV = LOCALE_KEYS.inventory;

type OutboundNoteItemTableRowProps = {
  index: number;
  item: OutboundNoteItemRowFormData;
  allItems: ItemTableDomain[];
  itemCategory: ItemCategoryDto | "";
  selectedItemIds: string[];
  errors?: FieldErrors<OutboundNoteItemRowFormData>;
  touched?: FieldTouched<OutboundNoteItemRowFormData>;
  onItemSelect: (index: number, item: ItemTableDomain | null) => void;
  onFieldChange: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => () => void;
  onRemove: (index: number) => void;
  pending?: boolean;
  disabled?: boolean;
};

// Sentinel value meaning "no pending change"
const NO_PENDING = Symbol("NO_PENDING");

function OutboundNoteItemTableRow({
  index,
  item,
  allItems,
  itemCategory,
  selectedItemIds,
  errors,
  touched,
  onItemSelect,
  onFieldChange,
  onBlur,
  onRemove,
  pending = false,
  disabled = false,
}: OutboundNoteItemTableRowProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [pendingItemOption, setPendingItemOption] = useState<
    SelectOption<string> | null | typeof NO_PENDING
  >(NO_PENDING);

  const showItemChangeConfirm = pendingItemOption !== NO_PENDING;
  const isTestCategory =
    itemCategory === "TEST_MATERIAL" || itemCategory === "TEST_PRODUCT";

  const getAvailableQuantity = (domainItem: ItemTableDomain): number =>
    isTestCategory ? domainItem.sampleQuantity : domainItem.quantity;

  const itemOptions = useMemo<SelectOption<string>[]>(
    () =>
      allItems
        .filter(
          (it) =>
            it.id === item.itemId ||
            (it.itemStatus === ITEM_STATUS.active &&
              getAvailableQuantity(it) > 0 &&
              !selectedItemIds.includes(it.id)),
        )
        .map((it) => ({ value: it.id, label: `${it.code} — ${it.name}` })),
    [allItems, item.itemId, selectedItemIds],
  );

  const selectedItemDomain =
    allItems.find((it) => it.id === item.itemId) ?? null;
  const currentQuantity = selectedItemDomain
    ? getAvailableQuantity(selectedItemDomain)
    : 0;
  const remainingQuantity = currentQuantity - (item.exportedQuantity || 0);

  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  function handleItemChange(option: SelectOption<string> | null) {
    const nextId = option?.value ?? "";
    // If the row already has an item selected, ask for confirmation
    if (item.itemId && nextId !== item.itemId) {
      setPendingItemOption(option);
      return;
    }
    const found = allItems.find((it) => it.id === option?.value) ?? null;
    onItemSelect(index, found);
  }

  function handleConfirmItemChange() {
    const opt = pendingItemOption === NO_PENDING ? null : pendingItemOption;
    setPendingItemOption(NO_PENDING);
    const found = allItems.find((it) => it.id === opt?.value) ?? null;
    onItemSelect(index, found);
  }

  function handleCancelItemChange() {
    setPendingItemOption(NO_PENDING);
  }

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

  return (
    <>
      <Table.Row>
        <Table.Cell align={TABLE_CELL_ALIGN.center}>
          <Text
            textSize={TABLE_TYPOGRAPHY.cell.size}
            weight={TABLE_TYPOGRAPHY.cell.weight}
          >
            {index + 1}
          </Text>
        </Table.Cell>

        <Table.Cell noPadding>
          <div className={styles.cellWrapper}>
            <SelectFormField
              id={`item-${index}`}
              message={translateKey(OBN.labels.onlyActiveItemsWithStock)}
              value={
                item.itemId
                  ? (itemOptions.find((o) => o.value === item.itemId) ?? null)
                  : null
              }
              options={itemOptions}
              onChange={handleItemChange}
              error={touched?.itemId ? errors?.itemId : undefined}
              noOptionsMessage={() =>
                translateKey(OBN.labels.onlyActiveItemsWithStock)
              }
              selectProps={{
                menuPortalTarget,
                isDisabled: pending || disabled,
                placeholder: translateKey(OBN.labels.selectItemPlaceholder),
              }}
            />
            {selectedItemDomain && (
              <div className={styles.itemInfoBlock}>
                <div className={styles.itemInfoRow}>
                  <Heading level={6}>
                    {translateKey(INV.item.labels.code)}
                  </Heading>
                  <FormField
                    id={`code-${index}`}
                    value={selectedItemDomain.code}
                    onChange={() => {}}
                    disabled
                    className={styles.cellInput}
                  />
                </div>
                <div className={styles.itemInfoRow}>
                  <Heading level={6}>
                    {translateKey(INV.item.labels.name)}
                  </Heading>
                  <FormField
                    id={`name-${index}`}
                    value={selectedItemDomain.name}
                    onChange={() => {}}
                    disabled
                    className={styles.cellInput}
                  />
                </div>
                <div className={styles.itemInfoRow}>
                  <Heading level={6}>
                    {translateKey(INV.item.labels.skuCode)}
                  </Heading>
                  <FormField
                    id={`skuCode-${index}`}
                    value={selectedItemDomain.skuCode}
                    onChange={() => {}}
                    disabled
                    className={styles.cellInput}
                  />
                </div>
                <div className={styles.itemInfoRow}>
                  <Heading level={6}>
                    {translateKey(INV.item.labels.warehouseName)}
                  </Heading>
                  <FormField
                    id={`warehouseName-${index}`}
                    value={selectedItemDomain.warehouseName}
                    onChange={() => {}}
                    disabled
                    className={styles.cellInput}
                  />
                </div>
              </div>
            )}
          </div>
        </Table.Cell>

        <Table.Cell align={TABLE_CELL_ALIGN.center}>
          <Text
            textSize={TABLE_TYPOGRAPHY.cell.size}
            weight={TABLE_TYPOGRAPHY.cell.weight}
          >
            {currentQuantity}
          </Text>
        </Table.Cell>

        <Table.Cell>
          <FormField
            id={`exportedQuantity-${index}`}
            type="number"
            value={item.exportedQuantity || ""}
            onChange={onFieldChange(index, "exportedQuantity")}
            onBlur={onBlur(index, "exportedQuantity")}
            error={
              touched?.exportedQuantity ? errors?.exportedQuantity : undefined
            }
            disabled={pending || disabled || !item.itemId}
            min={1}
            max={currentQuantity}
          />
        </Table.Cell>

        <Table.Cell align={TABLE_CELL_ALIGN.center}>
          <Text
            textSize={TABLE_TYPOGRAPHY.cell.size}
            weight={TABLE_TYPOGRAPHY.cell.weight}
          >
            {remainingQuantity}
          </Text>
        </Table.Cell>

        <Table.Cell align={TABLE_CELL_ALIGN.center}>
          <Button
            type="button"
            className={styles.removeButton}
            variant={BUTTON_VARIANTS.danger}
            onClick={handleDeleteClick}
            disabled={pending || disabled}
          >
            {translateKey(MSG.system.deleteAction)}
          </Button>
        </Table.Cell>
      </Table.Row>

      {/* Delete confirmation modal */}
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

      {/* Item change confirmation modal */}
      <Modal
        open={showItemChangeConfirm}
        onClose={handleCancelItemChange}
        title={translateKey(OBN.confirm.changeItemTitle)}
        width={MODAL_WIDTH.sm}
      >
        <div className={styles.confirmContent}>
          <Text textSize={TEXT_SIZES.sm}>
            {translateKey(OBN.confirm.changeItemMessage)}
          </Text>
          <div className={styles.confirmActions}>
            <Button
              variant={BUTTON_VARIANTS.ghost}
              onClick={handleCancelItemChange}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
            <Button
              variant={BUTTON_VARIANTS.danger}
              onClick={handleConfirmItemChange}
            >
              {translateKey(MSG.system.confirm)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

type OutboundNoteItemTableProps = {
  items: OutboundNoteItemRowFormData[];
  allItems: ItemTableDomain[];
  itemCategory: ItemCategoryDto | "";
  selectedItemIds: string[];
  itemErrors: FieldErrors<OutboundNoteItemRowFormData>[];
  itemTouched: FieldTouched<OutboundNoteItemRowFormData>[];
  onItemSelect: (index: number, item: ItemTableDomain | null) => void;
  onFieldChange: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (
    index: number,
    field: keyof OutboundNoteItemRowFormData,
  ) => () => void;
  onRemove: (index: number) => void;
  pending?: boolean;
  disabled?: boolean;
};

export function OutboundNoteItemTable({
  items,
  allItems,
  itemCategory,
  selectedItemIds,
  itemErrors,
  itemTouched,
  onItemSelect,
  onFieldChange,
  onBlur,
  onRemove,
  pending = false,
  disabled = false,
}: OutboundNoteItemTableProps) {
  const columns = OUTBOUND_NOTE_ITEM_TABLE_COLUMNS;

  return (
    <div className={styles.tableContainer}>
      <Table.Wrapper scrollX>
        <Table columns={columns}>
          <Table.Header sticky>
            <Table.Row hoverable={false}>
              <Table.Head align={TABLE_CELL_ALIGN.center}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(CK.indexColumn)}
                </Heading>
              </Table.Head>
              <Table.Head>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(OBN.labels.items)}
                </Heading>
              </Table.Head>
              <Table.Head align={TABLE_CELL_ALIGN.center}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(OBN.labels.currentQuantity)}
                </Heading>
              </Table.Head>
              <Table.Head>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(OBN.labels.exportedQuantity)}
                </Heading>
              </Table.Head>
              <Table.Head align={TABLE_CELL_ALIGN.center}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(OBN.labels.remainingQuantity)}
                </Heading>
              </Table.Head>
              <Table.Head align={TABLE_CELL_ALIGN.center}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(CK.actionsColumn)}
                </Heading>
              </Table.Head>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {items.length === 0 ? (
              <TableFallbackRow
                colSpan={columns.length}
                message={translateKey(CK.noData)}
              />
            ) : (
              items.map((item, index) => (
                <OutboundNoteItemTableRow
                  key={index}
                  index={index}
                  item={item}
                  allItems={allItems}
                  itemCategory={itemCategory}
                  selectedItemIds={selectedItemIds}
                  errors={itemErrors[index]}
                  touched={itemTouched[index]}
                  onItemSelect={onItemSelect}
                  onFieldChange={onFieldChange}
                  onBlur={onBlur}
                  onRemove={onRemove}
                  pending={pending}
                  disabled={disabled}
                />
              ))
            )}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    </div>
  );
}
