import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field/RichTextareaFormField";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type SelectOption } from "@/components/composite/select-field";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  type FabricCategorySketchRowErrors,
  type FabricCategorySketchRowTouched,
} from "@/features/rd/utils";
import { useFabricList } from "@/features/tag/hooks/fabric";
import { FABRIC_CATEGORY_SKETCH_TABLE_COLUMNS } from "./fabricCategorySketchTable.columns";
import styles from "./FabricCategorySketchTable.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;
const TAG = LOCALE_KEYS.tag;

const FABRIC_HEADERS = [
  { key: "fabricCategory", label: RD.sketch.labels.fabricCategory },
  { key: "quantity", label: RD.sketch.labels.quantity },
  { key: "unit", label: RD.sketch.labels.unit },
  { key: "qualify", label: RD.sketch.labels.qualify },
  { key: "note", label: RD.sketch.labels.notes },
] as const;

type FabricCategorySketchTableProps = {
  rows: FabricCategorySketchRow[];
  errors: FabricCategorySketchRowErrors[];
  touched: FabricCategorySketchRowTouched[];
  onFieldChange: (
    rowIndex: number,
    field: keyof FabricCategorySketchRow,
    value: string,
  ) => void;
  onBlur: (
    rowIndex: number,
    field: keyof FabricCategorySketchRowTouched,
  ) => void;
  onRemoveRow: (rowIndex: number) => void;
  fabricOptions: SelectOption<string>[];
  loadingFabrics?: boolean;
  disabled?: boolean;
};

export function FabricCategorySketchTable({
  rows,
  errors,
  touched,
  onFieldChange,
  onBlur,
  onRemoveRow,
  fabricOptions,
  loadingFabrics = false,
  disabled = false,
}: FabricCategorySketchTableProps) {
  const columns = FABRIC_CATEGORY_SKETCH_TABLE_COLUMNS;

  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  const { fabrics } = useFabricList({
    query: {},
    options: { pagination: false, filters: false, sorts: false },
  });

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

            {FABRIC_HEADERS.map((header) => (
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
          {rows.length === 0 ? (
            <TableFallbackRow
              colSpan={columns.length}
              message={translateKey(CK.noData)}
            />
          ) : (
            rows.map((row, rowIndex) => {
              const rowErrors = errors[rowIndex] ?? {};
              const rowTouched = touched[rowIndex] ?? {};

              const availableOptions = fabricOptions.filter(
                (o) =>
                  o.value === row.fabricCategoryId ||
                  !rows.some(
                    (r, i) => i !== rowIndex && r.fabricCategoryId === o.value,
                  ),
              );

              return (
                <Table.Row key={rowIndex}>
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {rowIndex + 1}
                    </Text>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    {(() => {
                      const selectedFabric = row.fabricCategoryId
                        ? fabrics.find(
                            (f: (typeof fabrics)[0]) =>
                              f.id === row.fabricCategoryId,
                          )
                        : undefined;
                      return (
                        <div className={styles.cellWrapper}>
                          <SelectFormField<string>
                            id={`fabric-sub-${rowIndex}-fabricCategoryId`}
                            options={availableOptions}
                            value={
                              fabricOptions.find(
                                (o) => o.value === row.fabricCategoryId,
                              ) ?? null
                            }
                            onChange={(option) =>
                              onFieldChange(
                                rowIndex,
                                "fabricCategoryId",
                                option?.value ?? "",
                              )
                            }
                            error={
                              rowTouched.fabricCategoryId
                                ? rowErrors.fabricCategoryId
                                : undefined
                            }
                            fullWidth
                            selectProps={{
                              placeholder: translateKey(
                                RD.sketch.labels.selectFabricPlaceholder,
                              ),
                              onBlur: () =>
                                onBlur(rowIndex, "fabricCategoryId"),
                              noOptionsMessage: () =>
                                translateKey(RD.sketch.labels.noFabricOptions),
                              isLoading: loadingFabrics,
                              isDisabled: disabled || loadingFabrics,
                              menuPortalTarget,
                              menuPosition: "fixed",
                            }}
                            required
                          />
                          {selectedFabric && (
                            <>
                              <div className={styles.fabricInfoBlock}>
                                <Heading level={6}>
                                  {translateKey(TAG.fabric.labels.code)}
                                </Heading>
                                <FormField
                                  id={`fabric-sub-${rowIndex}-code-display`}
                                  value={selectedFabric.code}
                                  onChange={() => {}}
                                  disabled
                                  className={styles.cellInput}
                                />
                              </div>
                              <div className={styles.fabricInfoBlock}>
                                <Heading level={6}>
                                  {translateKey(TAG.fabric.labels.material)}
                                </Heading>
                                <FormField
                                  id={`fabric-sub-${rowIndex}-material-display`}
                                  value={selectedFabric.material}
                                  onChange={() => {}}
                                  disabled
                                  className={styles.cellInput}
                                />
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })()}
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <FormField
                        id={`fabric-sub-${rowIndex}-quantity`}
                        value={row.quantity}
                        onChange={(e) =>
                          onFieldChange(rowIndex, "quantity", e.target.value)
                        }
                        onBlur={() => onBlur(rowIndex, "quantity")}
                        error={
                          rowTouched.quantity ? rowErrors.quantity : undefined
                        }
                        disabled={disabled}
                        className={styles.cellInput}
                        required
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <FormField
                        id={`fabric-sub-${rowIndex}-unit`}
                        value={row.unit}
                        onChange={(e) =>
                          onFieldChange(rowIndex, "unit", e.target.value)
                        }
                        onBlur={() => onBlur(rowIndex, "unit")}
                        error={rowTouched.unit ? rowErrors.unit : undefined}
                        disabled={disabled}
                        className={styles.cellInput}
                        required
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <RichTextareaFormField
                        id={`fabric-sub-${rowIndex}-qualify`}
                        value={row.qualify}
                        onChange={(value) =>
                          onFieldChange(rowIndex, "qualify", value)
                        }
                        onBlur={() => onBlur(rowIndex, "qualify")}
                        error={
                          rowTouched.qualify ? rowErrors.qualify : undefined
                        }
                        maxLength={500}
                        minHeight={80}
                        maxHeight={200}
                        toolbarWrap={false}
                        fullWidth
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <RichTextareaFormField
                        id={`fabric-sub-${rowIndex}-note`}
                        value={row.note}
                        onChange={(value) =>
                          onFieldChange(rowIndex, "note", value)
                        }
                        onBlur={() => onBlur(rowIndex, "note")}
                        error={rowTouched.note ? rowErrors.note : undefined}
                        maxLength={500}
                        minHeight={80}
                        maxHeight={200}
                        toolbarWrap={false}
                        fullWidth
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      variant={BUTTON_VARIANTS.danger}
                      onClick={() => onRemoveRow(rowIndex)}
                      disabled={disabled}
                    >
                      {translateKey(MSG.system.deleteAction)}
                    </Button>
                  </Table.Cell>
                </Table.Row>
              );
            })
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
