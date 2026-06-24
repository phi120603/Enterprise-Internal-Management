import { useMemo, type ChangeEvent } from "react";
import { Table, TABLE_CELL_ALIGN } from "@/components/composite/table";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import {
  FormField,
  INPUT_FORMATS,
} from "@/components/composite/form/form-field";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatVnd } from "@/utils/currency.util";
import { SoftGrnItemTableRowItemCell } from "./soft-grn-item-table-row-item-cell";
import { SoftGrnItemTableRowQualifyCell } from "./soft-grn-item-table-row-qualify-cell";
import { type SoftGrnItemTableRowProps } from "../SoftGrnItemTable.types";
import styles from "../SoftGrnItemTable.module.css";
import { isItemMaterialCategory } from "@/entities/item";

const MSG = LOCALE_KEYS.messages;

export function SoftGrnItemTableRow({
  index,
  item,
  selectedExistingItemIds,
  itemCategory,
  sketchQualify,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  errors,
  touched,
  onItemSelect,
  onEnterCreateMode,
  onReset,
  onFieldChange,
  onBlur,
  onRemove,
  pending = false,
  disabled = false,
  readOnly = false,
}: SoftGrnItemTableRowProps) {
  const isCreateMode = item.itemId === null;
  const isExistingMode = typeof item.itemId === "string";

  const items = isItemMaterialCategory(itemCategory) ? materials : products;
  const warehouses = isItemMaterialCategory(itemCategory)
    ? materialWarehouses
    : productWarehouses;

  const itemsLoading = false;
  const warehousesLoading = false;

  const itemOptions = useMemo<SelectOption<string>[]>(() => {
    const currentItemId = typeof item.itemId === "string" ? item.itemId : null;

    return items
      .filter(
        (it) =>
          it.id === currentItemId || !selectedExistingItemIds.includes(it.id),
      )
      .map((it) => ({ value: it.id, label: `${it.code} — ${it.name}` }));
  }, [item.itemId, items, selectedExistingItemIds]);

  const warehouseOptions = useMemo<SelectOption<string>[]>(
    () => warehouses.map((w) => ({ value: w.id, label: w.name })),
    [warehouses],
  );

  const fabricOptions = useMemo<SelectOption<string>[]>(
    () =>
      sketchFabrics.map((f) => ({
        value: f.id,
        label: f.name,
      })),
    [sketchFabrics],
  );

  const selectedItem = isExistingMode
    ? (itemOptions.find((o) => o.value === item.itemId) ?? null)
    : null;

  const selectedFabric =
    fabricOptions.find((o) => o.value === item.fabricCategorySketchId) ?? null;

  const selectedFabricData =
    sketchFabrics.find((f) => f.id === item.fabricCategorySketchId) ?? null;

  const selectedWarehouse =
    warehouseOptions.find((o) => o.value === item.warehouseId) ?? null;

  const showFabricColumn = isItemMaterialCategory(itemCategory);

  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  function handleItemSelectChange(option: SelectOption<string> | null) {
    if (!option) {
      onItemSelect(index, null);
      return;
    }

    const found = items.find((it) => it.id === option.value) ?? null;
    onItemSelect(index, found);
  }

  function handleFabricChange(option: SelectOption<string> | null) {
    onFieldChange(
      index,
      "fabricCategorySketchId",
    )({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  function handleWarehouseChange(option: SelectOption<string> | null) {
    onFieldChange(
      index,
      "warehouseId",
    )({
      target: { value: option?.value ?? "" },
    } as ChangeEvent<HTMLInputElement>);
  }

  return (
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
        <SoftGrnItemTableRowItemCell
          index={index}
          item={item}
          itemCategory={itemCategory}
          readOnly={readOnly}
          isCreateMode={isCreateMode}
          isExistingMode={isExistingMode}
          pending={pending}
          disabled={disabled}
          itemOptions={itemOptions}
          selectedItem={selectedItem}
          warehouseOptions={warehouseOptions}
          selectedWarehouse={selectedWarehouse}
          itemsLoading={itemsLoading}
          warehousesLoading={warehousesLoading}
          menuPortalTarget={menuPortalTarget}
          errors={errors}
          touched={touched}
          onItemSelectChange={handleItemSelectChange}
          onWarehouseChange={handleWarehouseChange}
          onEnterCreateMode={() => onEnterCreateMode(index)}
          onFieldChange={(field) => onFieldChange(index, field)}
          onBlur={(field) => onBlur(index, field)}
        />
      </Table.Cell>

      <Table.Cell noPadding={showFabricColumn}>
        <SoftGrnItemTableRowQualifyCell
          index={index}
          item={item}
          showFabricColumn={showFabricColumn}
          readOnly={readOnly}
          disabled={disabled}
          pending={pending}
          sketchQualify={sketchQualify}
          selectedFabric={selectedFabric}
          selectedFabricData={selectedFabricData}
          fabricOptions={fabricOptions}
          menuPortalTarget={menuPortalTarget}
          errors={errors}
          touched={touched}
          onFabricChange={handleFabricChange}
          onBlur={(field) => onBlur(index, field)}
        />
      </Table.Cell>

      <Table.Cell noPadding>
        <div className={styles.cellWrapper}>
          <FormField
            id={`unitPrice-${index}`}
            min={0}
            value={String(item.unitPrice)}
            onChange={onFieldChange(index, "unitPrice")}
            onBlur={onBlur(index, "unitPrice")}
            error={touched?.unitPrice ? errors?.unitPrice : undefined}
            disabled={disabled || pending || (readOnly && item.unitPrice > 0)}
            className={styles.cellInput}
            required
            format={INPUT_FORMATS.money}
          />
        </div>
      </Table.Cell>

      <Table.Cell noPadding>
        <div className={styles.cellWrapper}>
          <FormField
            id={`importedQuantity-${index}`}
            type="number"
            min={0}
            value={String(item.importedQuantity)}
            onChange={onFieldChange(index, "importedQuantity")}
            onBlur={onBlur(index, "importedQuantity")}
            error={
              touched?.importedQuantity ? errors?.importedQuantity : undefined
            }
            disabled={disabled || pending || readOnly}
            className={styles.cellInput}
            required
          />
        </div>
      </Table.Cell>

      <Table.Cell>
        <Text
          textSize={TABLE_TYPOGRAPHY.cell.size}
          weight={TABLE_TYPOGRAPHY.cell.weight}
        >
          {formatVnd(item.unitPrice * item.importedQuantity)}
        </Text>
      </Table.Cell>

      <Table.Cell align={TABLE_CELL_ALIGN.center}>
        <div className={styles.actionCell}>
          {isCreateMode && (
            <Button
              type="button"
              variant={BUTTON_VARIANTS.ghost}
              onClick={() => onReset(index)}
              disabled={disabled || pending || readOnly}
            >
              {translateKey(MSG.system.cancel)}
            </Button>
          )}

          <Button
            type="button"
            variant={BUTTON_VARIANTS.danger}
            onClick={() => onRemove(index)}
            disabled={disabled || pending || readOnly}
          >
            {translateKey(MSG.system.deleteAction)}
          </Button>
        </div>
      </Table.Cell>
    </Table.Row>
  );
}
