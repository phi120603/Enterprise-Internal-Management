import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Link } from "@/components/ui/navigation/Link";
import { LINK_TEXT_SIZES } from "@/components/ui/navigation/Anchor";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { ROUTES } from "@/data/config/routing/routes";
import { type FabricCategorySketchUi } from "@/features/tag/entities/fabric";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { FABRIC_DETAIL_SKETCH_SUB_LIST_TABLE_COLUMNS } from "./FabricDetailSketchSubListTable.columns";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

const HEADERS = [
  { key: "sketchName", label: TAG.fabric.labels.sketchName },
  { key: "unit", label: TAG.fabric.labels.sketchUnit },
  { key: "quantity", label: TAG.fabric.labels.sketchQuantity },
  { key: "note", label: TAG.fabric.labels.sketchNote },
] as const;

type FabricDetailSketchSubListTableProps = {
  data: FabricCategorySketchUi[];
  disableViewDetail?: boolean;
  detailNavigationState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  };
};

export function FabricDetailSketchSubListTable({
  data,
  disableViewDetail = false,
  detailNavigationState,
}: FabricDetailSketchSubListTableProps) {
  const detailHref =
    detailNavigationState?.from === "proposal" &&
    detailNavigationState.proposalId
      ? `${ROUTES.application.proposalDetail.to(detailNavigationState.proposalId)}?lookupBy=proposalId`
      : undefined;

  return (
    <Table.Wrapper scrollX>
      <Table columns={FABRIC_DETAIL_SKETCH_SUB_LIST_TABLE_COLUMNS}>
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

            {HEADERS.map((header) => (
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
            <TableFallbackRow
              colSpan={FABRIC_DETAIL_SKETCH_SUB_LIST_TABLE_COLUMNS.length}
              message={translateKey(CK.noData)}
            />
          ) : (
            data.map((item, index) => (
              <Table.Row key={item.id}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Table.IndexLinkCell
                    to={detailHref ?? ROUTES.rd.sketchDetail.to(item.id)}
                    disabled={disableViewDetail}
                    state={detailNavigationState}
                  >
                    {index + 1}
                  </Table.IndexLinkCell>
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
                    {item.unit}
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
                  <RichTextDisplay
                    html={item.note}
                    variant={RICH_TEXT_DISPLAY_VARIANTS.subtle}
                    emptyFallback="-"
                  />
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Link
                    to={detailHref ?? ROUTES.rd.sketchDetail.to(item.id)}
                    asButton
                    disabled={disableViewDetail}
                    textSize={LINK_TEXT_SIZES.sm}
                    state={detailNavigationState}
                    onClick={(e) => {
                      if (disableViewDetail) e.preventDefault();
                    }}
                  >
                    {translateKey(CK.detailButton)}
                  </Link>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
