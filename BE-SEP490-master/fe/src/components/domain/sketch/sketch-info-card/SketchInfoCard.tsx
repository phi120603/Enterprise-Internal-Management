import { DetailGrid, DetailField } from "@/components/composite/detail";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { type SketchDetailUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Text } from "@/components/typography/text";
import { getSketchStatusTone } from "@/features/rd/utils";

type SketchInfoCardProps = {
  sketchUi: SketchDetailUi;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function SketchInfoCard({ sketchUi }: SketchInfoCardProps) {
  const statusTone = getSketchStatusTone(sketchUi.status);

  return (
    <Card height={CARD_HEIGHT.full}>
      <DetailGrid>
        <DetailField
          label={translateKey(RD.sketch.labels.name)}
          value={sketchUi.name}
          span={2}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.type)}
          value={sketchUi.type}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.draft)}
          value={sketchUi.draftName}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.qualify)}
          useValueContainer={false}
          value={
            <RichTextDisplay
              html={sketchUi.qualify}
              variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              emptyFallback={translateKey(CK.noData)}
            />
          }
          span={2}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.notes)}
          useValueContainer={false}
          value={
            <RichTextDisplay
              html={sketchUi.note}
              variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              emptyFallback={translateKey(CK.noData)}
            />
          }
          span={2}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.createBy)}
          value={sketchUi.createBy.fullName}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.createdAt)}
          value={sketchUi.createAt}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.updatedAt)}
          value={sketchUi.updateAt}
        />

        <DetailField
          label={translateKey(RD.sketch.labels.status)}
          value={<Text tone={statusTone}>{sketchUi.status}</Text>}
        />
      </DetailGrid>
    </Card>
  );
}
