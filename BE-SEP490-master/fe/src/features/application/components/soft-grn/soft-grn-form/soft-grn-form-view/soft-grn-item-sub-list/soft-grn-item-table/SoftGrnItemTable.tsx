import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Heading } from "@/components/typography/heading";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getSoftGrnItemTableColumns } from "./softGrnItemTable.columns";
import { SoftGrnItemTableRow } from "./soft-grn-item-table-row";
import { type SoftGrnItemTableProps } from "./SoftGrnItemTable.types";
import { isItemMaterialCategory } from "@/entities/item";

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;
const INV = LOCALE_KEYS.inventory;

export type { SoftGrnItemTableProps } from "./SoftGrnItemTable.types";

export function SoftGrnItemTable({
  items,
  selectedExistingItemIds,
  itemCategory,
  sketchQualify,
  sketchFabrics,
  materials,
  products,
  materialWarehouses,
  productWarehouses,
  itemErrors,
  itemTouched,
  onItemSelect,
  onEnterCreateMode,
  onReset,
  onFieldChange,
  onBlur,
  onRemove,
  pending = false,
  disabled = false,
  readOnly = false,
}: SoftGrnItemTableProps) {
  const columns = getSoftGrnItemTableColumns();
  const itemHeaderLabel = isItemMaterialCategory(itemCategory)
    ? INV.item.labels.categoryMaterial
    : INV.item.labels.categoryProduct;
  const itemHeaders = [
    { key: "item", label: itemHeaderLabel },
    {
      key: "sketchQualify",
      label: GRN.labels.sketchQualify,
    },
    { key: "unitPrice", label: GRN.labels.unitPrice },
    { key: "importedQuantity", label: GRN.labels.importedQuantity },
    { key: "total", label: GRN.labels.total },
  ];

  return (
    <Table.Wrapper scrollX>
      <Table columns={columns} responsiveColumns={false}>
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

            {itemHeaders.map((header) => (
              <Table.Head key={header.key}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(header.label)}
                </Heading>
              </Table.Head>
            ))}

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
            items.map((item, itemIndex) => (
              <SoftGrnItemTableRow
                key={itemIndex}
                index={itemIndex}
                item={item}
                selectedExistingItemIds={selectedExistingItemIds}
                itemCategory={itemCategory}
                sketchQualify={sketchQualify}
                sketchFabrics={sketchFabrics}
                materials={materials}
                products={products}
                materialWarehouses={materialWarehouses}
                productWarehouses={productWarehouses}
                errors={itemErrors[itemIndex]}
                touched={itemTouched[itemIndex]}
                onItemSelect={onItemSelect}
                onEnterCreateMode={onEnterCreateMode}
                onReset={onReset}
                onFieldChange={onFieldChange}
                onBlur={onBlur}
                onRemove={onRemove}
                pending={pending}
                disabled={disabled}
                readOnly={readOnly}
              />
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
