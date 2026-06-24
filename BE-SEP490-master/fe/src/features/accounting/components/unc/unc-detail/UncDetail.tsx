import { type UncDetailUi } from "../../../entities/unc";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { ImageCard } from "@/components/composite/image-card";
import { SplitLeft, SplitRow, SplitRight } from "@/components/composite/split-row";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type UncDetailProps = {
  uncUi: UncDetailUi;
  imageUrl?: string;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function UncDetail({ uncUi, imageUrl }: UncDetailProps) {
  return (
    <SplitRow>
      <SplitLeft>
        <Card height={CARD_HEIGHT.full}>
          <DetailGrid>
            <DetailField
              label={translateKey(CK.id)}
              value={uncUi.id}
              span={2}
            />

            <DetailField
              label={translateKey(ACC.unc.labels.code)}
              value={uncUi.uncCode}
            />

            <DetailField
              label={translateKey(ACC.unc.labels.amount)}
              value={uncUi.amount}
            />

            <DetailField
              label={translateKey(ACC.unc.labels.createdAt)}
              value={uncUi.createdAt}
            />

            <DetailField
              label={translateKey(ACC.unc.labels.processedDate)}
              value={uncUi.processedDate}
            />
          </DetailGrid>
        </Card>
      </SplitLeft>

      <SplitRight>
        <ImageCard
          title={translateKey(CK.image)}
          src={imageUrl}
          alt={uncUi.id}
          height={CARD_HEIGHT.full}
        />
      </SplitRight>
    </SplitRow>
  );
}
