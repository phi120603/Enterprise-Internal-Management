import { type UserDetailUi } from "@/entities/user";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { Text } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getUserStatusTone } from "@/features/system/utils";

type UserInfoCardProps = {
  userUi: UserDetailUi;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function UserInfoCard({ userUi }: UserInfoCardProps) {
  const statusTone = getUserStatusTone(userUi.status);

  return (
    <Card height={CARD_HEIGHT.full}>
      <DetailGrid>
        <DetailField
          label={translateKey(SYSTEM.user.labels.fullName)}
          value={userUi.fullName || "-"}
          span={2}
        />

        <DetailField
          label={translateKey(SYSTEM.user.labels.name)}
          value={userUi.name || "-"}
          span={2}
        />

        <DetailField label={translateKey(CK.email)} value={userUi.email} />

        <DetailField
          label={translateKey(CK.phone)}
          value={userUi.phone || "-"}
        />

        <DetailField
          label={translateKey(SYSTEM.user.labels.address)}
          value={userUi.address || "-"}
          span={2}
        />

        <DetailField
          label={translateKey(SYSTEM.user.labels.citizenId)}
          value={userUi.citizenId || "-"}
        />

        <DetailField
          label={translateKey(SYSTEM.user.labels.status)}
          value={<Text tone={statusTone}>{userUi.status}</Text>}
        />
      </DetailGrid>
    </Card>
  );
}
