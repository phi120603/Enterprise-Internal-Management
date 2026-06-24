import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type PaginatedTableProps } from "@/types";
import { getPagination } from "@/utils";
import { useMemo } from "react";
import { type ExecutionUi } from "../../../entities/execution";
import {
  getExecutionDueDateTone,
  getExecutionStartDateTone,
} from "../../../utils";
import { EXECUTION_TABLE_COLUMNS } from "./ExecutionTable.columns";
import styles from "./ExecutionTable.module.css";

type ExecutionTableProps = Pick<
  PaginatedTableProps<ExecutionUi>,
  "data" | "page" | "pageSize"
>;

const CK = LOCALE_KEYS.common;
const EXECUTION = LOCALE_KEYS.planning.execution;

const EXECUTION_HEADERS = [
  EXECUTION.labels.name,
  EXECUTION.labels.createdTime,
  EXECUTION.labels.progress,
  EXECUTION.labels.startDate,
  EXECUTION.labels.dueDate,
  EXECUTION.labels.assignee,
  EXECUTION.labels.note,
] as const;

export function ExecutionTable({
  data,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
}: ExecutionTableProps) {
  const { startIndex } = getPagination(page, pageSize, data.length);

  const filteredHeaders = useMemo(() => {
    return EXECUTION_HEADERS;
  }, []);

  const filteredColumns = useMemo(() => {
    return EXECUTION_TABLE_COLUMNS;
  }, []);

  return (
    <div className={styles.tableContainer}>
      <Table.Wrapper scrollX scrollY maxHeight="22rem">
        <Table columns={filteredColumns}>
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

              {filteredHeaders.map((label) => (
                <Table.Head key={label}>
                  <Heading
                    level={TABLE_TYPOGRAPHY.header.level}
                    weight={TABLE_TYPOGRAPHY.header.weight}
                  >
                    {translateKey(label)}
                  </Heading>
                </Table.Head>
              ))}
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {data.length === 0 ? (
              <TableFallbackRow
                colSpan={filteredHeaders.length + 2}
                message={translateKey(CK.noData)}
              />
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
                      {item.createdTime}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={
                        item.progressValue === 100
                          ? TEXT_TONES.success
                          : TEXT_TONES.warning
                      }
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.progress}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={getExecutionStartDateTone(
                        item.startDate,
                        item.progressValue,
                      )}
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.startDate}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      tone={getExecutionDueDateTone(
                        item.dueDate,
                        item.progressValue,
                      )}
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
                      {item.assignee}
                    </Text>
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
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table>
      </Table.Wrapper>
    </div>
  );
}
