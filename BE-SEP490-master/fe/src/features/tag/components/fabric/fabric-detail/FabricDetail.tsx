import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Card } from "@/components/ui/card";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type FabricDetailUi } from "../../../entities/fabric";
import { FabricDetailSketchSubList } from "./fabric-detail-sketch-sub-list";

type FabricDetailProps = {
  fabricUi: FabricDetailUi;
  canViewSketchDetail?: boolean;
  sketchDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  };
};

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

export function FabricDetail({
  fabricUi,
  canViewSketchDetail = false,
  sketchDetailState,
}: FabricDetailProps) {
  return (
    <>
      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(CK.name)}
            value={fabricUi.name}
            span={2}
          />

          <DetailField
            label={translateKey(TAG.fabric.labels.code)}
            value={fabricUi.code}
          />

          <DetailField
            label={translateKey(TAG.fabric.labels.material)}
            value={fabricUi.material}
          />

          <DetailField
            label={translateKey(TAG.fabric.labels.notes)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={fabricUi.note}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />
        </DetailGrid>
      </Card>

      <Card title={translateKey(TAG.fabric.labels.fabricCategorySketches)}>
        <FabricDetailSketchSubList
          sketches={fabricUi.fabricCategorySketches}
          disableViewDetail={!canViewSketchDetail}
          detailNavigationState={sketchDetailState}
        />
      </Card>
    </>
  );
}
