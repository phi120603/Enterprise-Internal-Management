import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { Button } from "@/components/composite/button";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type FabricCategorySketchUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getPagination } from "@/utils";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { FABRIC_VIEW_COLUMNS } from "./FabricCategorySketchViewTable.columns";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const RD = LOCALE_KEYS.rd;

const FABRIC_VIEW_HEADERS = [
  { key: "name", label: TAG.fabric.labels.name },
  { key: "code", label: TAG.fabric.labels.code },
  { key: "material", label: TAG.fabric.labels.material },
  { key: "quantityRequired", label: RD.sketch.labels.quantity },
  { key: "unit", label: RD.sketch.labels.unit },
  { key: "qualify", label: RD.sketch.labels.qualify },
  { key: "note", label: RD.sketch.labels.notes },
] as const;

type FabricCategorySketchViewTableProps = {
  data: FabricCategorySketchUi[];
  page?: number;
  pageSize?: number;
  loading?: boolean;
  onViewDetail?: (id: string) => void;
};

export function FabricCategorySketchViewTable({
  data,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  loading = false,
  onViewDetail,
}: FabricCategorySketchViewTableProps) {
  const { startIndex } = getPagination(page, pageSize, data.length);

  return (
    <Table.Wrapper scrollX>
      <Table columns={FABRIC_VIEW_COLUMNS}>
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

            {FABRIC_VIEW_HEADERS.map((header) => (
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
          {data.length === 0 ? (
            loading ? (
              <TableFallbackRow
                colSpan={FABRIC_VIEW_COLUMNS.length}
                message={translateKey(CK.loading)}
              />
            ) : (
              <TableFallbackRow
                colSpan={FABRIC_VIEW_COLUMNS.length}
                message={translateKey(CK.noData)}
              />
            )
          ) : (
            data.map((item, index) => (
              <Table.Row key={item.id}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {startIndex + index + 1}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                    weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                  >
                    {item.name}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.code}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.material}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.quantity}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.unit}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  {item.qualify ? (
                    <RichTextDisplay html={item.qualify} />
                  ) : (
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      —
                    </Text>
                  )}
                </Table.Cell>

                <Table.Cell>
                  {item.note ? (
                    <RichTextDisplay html={item.note} />
                  ) : (
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      —
                    </Text>
                  )}
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Button onClick={() => onViewDetail?.(item.id)}>
                    {translateKey(CK.detailButton)}
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
