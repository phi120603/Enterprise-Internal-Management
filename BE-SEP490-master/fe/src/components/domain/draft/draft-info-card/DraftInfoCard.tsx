import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { type DraftDetailUi } from "@/entities/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Text } from "@/components/typography/text";
import { getDraftStatusTone } from "@/features/rd/utils";

type DraftInfoCardProps = {
  draftUi: DraftDetailUi;
};

const RD = LOCALE_KEYS.rd;
const CK = LOCALE_KEYS.common;

export function DraftInfoCard({ draftUi: draft }: DraftInfoCardProps) {
  const statusTone = getDraftStatusTone(draft.status);

  return (
    <Card height={CARD_HEIGHT.full}>
      <DetailGrid>
        <DetailField
          label={translateKey(RD.draft.labels.name)}
          value={draft.name}
          span={2}
        />

        <DetailField
          label={translateKey(RD.draft.labels.collection)}
          value={draft.collection}
        />

        <DetailField
          label={translateKey(RD.draft.labels.version)}
          value={draft.version}
        />
        {/* <DetailField
                    label="Production plan"
                    value={draft.productionPlan}
                  /> */}

        <DetailField
          label={translateKey(RD.draft.labels.description)}
          useValueContainer={false}
          value={
            <RichTextDisplay
              html={draft.description}
              variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              emptyFallback={translateKey(CK.noData)}
            />
          }
          span={2}
        />

        <DetailField
          label={translateKey(RD.draft.labels.createdAt)}
          value={draft.createAt}
        />

        <DetailField
          label={translateKey(RD.draft.labels.updateAt)}
          value={draft.updateAt}
        />

        <DetailField
          label={translateKey(RD.draft.labels.createBy)}
          value={draft.createBy.fullName}
        />

        <DetailField
          label={translateKey(RD.draft.labels.status)}
          value={<Text tone={statusTone}>{draft.status}</Text>}
        />
      </DetailGrid>
    </Card>
  );
}
