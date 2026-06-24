import { type UserDetailUi } from "@/entities/user";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type UserDeptCardProps = {
  userUi: UserDetailUi;
};

const SYSTEM = LOCALE_KEYS.system;

export function UserDeptCard({ userUi }: UserDeptCardProps) {
  const departmentRole = userUi.departmentRoles[0];
  const departmentName = departmentRole?.departmentName ?? "-";
  const roleName = departmentRole?.roleName ?? "-";

  return (
    <Card height={CARD_HEIGHT.full}>
      <DetailGrid>
        <DetailField
          label={translateKey(SYSTEM.user.labels.department)}
          value={departmentName}
        />

        <DetailField
          label={translateKey(SYSTEM.user.labels.role)}
          value={roleName}
        />
      </DetailGrid>
    </Card>
  );
}
