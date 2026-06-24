import { type DepartmentDetailUi } from "@/entities/department";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { Text } from "@/components/typography/text";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { getDepartmentStatusTone } from "@/features/system/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type DepartmentDetailProps = {
  departmentUi: DepartmentDetailUi;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function DepartmentDetail({ departmentUi }: DepartmentDetailProps) {
  const statusTone = getDepartmentStatusTone(departmentUi.status);

  return (
    <Card height={CARD_HEIGHT.full}>
      <DetailGrid>
        <DetailField
          label={translateKey(SYSTEM.department.labels.name)}
          value={departmentUi.name}
          span={2}
        />

        <DetailField
          label={translateKey(SYSTEM.department.labels.code)}
          value={departmentUi.code}
        />

        <DetailField
          label={translateKey(SYSTEM.department.labels.status)}
          value={<Text tone={statusTone}>{departmentUi.status}</Text>}
        />

        <DetailField
          label={translateKey(SYSTEM.department.labels.description)}
          useValueContainer={false}
          value={
            <RichTextDisplay
              html={departmentUi.description}
              variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              emptyFallback={translateKey(CK.noData)}
            />
          }
          span={2}
        />
      </DetailGrid>
    </Card>
  );
}
