import { SKETCH_UI_STATUS, type SketchUiStatus } from "@/entities/sketch";
import { type SketchDetailDomain } from "@/entities/sketch";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";

export function getSketchStatusTone(
  status: SketchUiStatus,
): TextTone | undefined {
  switch (status) {
    case SKETCH_UI_STATUS.approved:
      return TEXT_TONES.success;
    case SKETCH_UI_STATUS.rejectedByHod:
    case SKETCH_UI_STATUS.rejected:
      return TEXT_TONES.danger;
    default:
      return undefined;
  }
}

export function buildSketchFabricList(
  sketch: SketchDetailDomain | null | undefined,
): SoftItemFabricCategorySketch[] {
  return (
    sketch?.fabrics.map((f) => ({
      id: f.id,
      name: f.name,
      qualify: f.qualify,
    })) ?? []
  );
}
