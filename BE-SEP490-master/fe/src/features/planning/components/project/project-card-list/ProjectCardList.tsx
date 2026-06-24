import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type ProjectTableUi } from "../../../entities/project";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ProjectCardListProps = Pick<
  PaginatedTableProps<ProjectTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const PROJECT = LOCALE_KEYS.planning.project;

export function ProjectCardList({
  data,
  loading,
  onViewDetail,
  viewDetailDisabled = false,
}: ProjectCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.name}
          fields={[
            {
              label: translateKey(PROJECT.labels.createdTime),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.createdTime}
                </Text>
              ),
            },
            {
              label: translateKey(PROJECT.labels.planCount),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.planCount}
                </Text>
              ),
            },
          ]}
          action={
            <Button
              onClick={() => onViewDetail?.(item.id)}
              disabled={viewDetailDisabled}
            >
              {translateKey(CK.viewDetails)}
            </Button>
          }
        />
      )}
    />
  );
}
