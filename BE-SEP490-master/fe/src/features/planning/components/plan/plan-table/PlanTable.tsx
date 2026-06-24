import { Button } from "@/components/composite/button";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { type PlanTableUi } from "../../../entities/plan";
import { PLAN_TABLE_COLUMNS } from "./planTable.columns";
import styles from "./PlanTable.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  getPlanDueDateTone,
  getPlanStartDateTone,
  getPlanStatusTone,
} from "@/features/planning/utils";
import { ROUTES } from "@/data/config/routing/routes";

type PlanTableProps = {
  data: PlanTableUi[];
  loading?: boolean;
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const PLAN = LOCALE_KEYS.planning.plan;

const PLAN_HEADERS = [
  { key: "name", label: PLAN.labels.name },
  { key: "createdTime", label: PLAN.labels.createdTime },
  { key: "status", label: PLAN.labels.status },
  { key: "type", label: PLAN.labels.type },
  { key: "startDate", label: PLAN.labels.startDate },
  { key: "dueDate", label: PLAN.labels.dueDate },
  { key: "target", label: PLAN.labels.target },
  { key: "fullName", label: PLAN.labels.username },
  { key: "progress", label: PLAN.labels.progress },
] as const;

export function PlanTable({
  data,
  loading = false,
  onViewDetail,
  viewDetailDisabled = false,
}: PlanTableProps) {
  const columns = PLAN_TABLE_COLUMNS;

  return (
    <div className={styles.tableContainer}>
      <Table.Wrapper scrollX>
        <Table columns={columns}>
          <Table.Header sticky>
            <Table.Row hoverable={false}>
              {PLAN_HEADERS.map((header) => (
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
                  colSpan={columns.length}
                  message={translateKey(CK.loading)}
                />
              ) : (
                <TableFallbackRow
                  colSpan={columns.length}
                  message={translateKey(CK.noData)}
                />
              )
            ) : (
              data.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell>
                    <Table.IndexLinkCell
                      to={ROUTES.planning.planDetail.to(item.id)}
                      disabled={viewDetailDisabled}
                      align={TABLE_CELL_ALIGN.left}
                      textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                      weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                    >
                      {item.name}
                    </Table.IndexLinkCell>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.createdTime}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={getPlanStatusTone(item.status)}
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.status}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.type}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={getPlanStartDateTone(item.startDate, item.status)}
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.startDate}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={getPlanDueDateTone(item.dueDate, item.status)}
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.dueDate}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.target}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.fullName}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.progress}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      onClick={() => onViewDetail?.(item.id)}
                      disabled={viewDetailDisabled}
                    >
                      {translateKey(CK.viewDetails)}
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    </div>
  );
}
