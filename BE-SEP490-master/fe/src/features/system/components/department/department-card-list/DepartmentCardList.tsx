import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type DepartmentTableUi } from "@/entities/department";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getDepartmentStatusTone } from "@/features/system/utils";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type DepartmentCardListProps = Pick<
  PaginatedTableProps<DepartmentTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function DepartmentCardList({
  data,
  loading,
  onViewDetail,
}: DepartmentCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getDepartmentStatusTone(item.status);
        return (
          <TableItemCard
            key={item.id}
            title={item.name}
            fields={[
              {
                label: translateKey(SYSTEM.department.labels.status),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                    tone={statusTone}
                  >
                    {item.status}
                  </Text>
                ),
              },
            ]}
            action={
              <Button onClick={() => onViewDetail?.(item.id)}>
                {translateKey(CK.viewDetails)}
              </Button>
            }
          />
        );
      }}
    />
  );
}
