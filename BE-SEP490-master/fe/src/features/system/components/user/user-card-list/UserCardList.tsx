import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type UserTableUi } from "@/entities/user";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getUserStatusTone } from "@/features/system/utils";

type UserCardListProps = Pick<
  PaginatedTableProps<UserTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function UserCardList({
  data,
  loading,
  onViewDetail,
}: UserCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item, index) => {
        const primaryRole = item.departmentRoles[0];
        const statusTone = getUserStatusTone(item.status);

        return (
          <TableItemCard
            key={`${item.id}-${index}`}
            title={item.name}
            fields={[
              {
                label: translateKey(SYSTEM.user.labels.department),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {primaryRole?.departmentName ?? "-"}
                  </Text>
                ),
              },
              {
                label: translateKey(SYSTEM.user.labels.role),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {primaryRole?.roleName ?? "-"}
                  </Text>
                ),
              },
              {
                label: translateKey(SYSTEM.user.labels.status),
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
                {translateKey(CK.detailButton)}
              </Button>
            }
          />
        );
      }}
    />
  );
}
