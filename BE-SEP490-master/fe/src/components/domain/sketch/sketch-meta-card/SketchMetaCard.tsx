import { ImageCard } from "@/components/composite/image-card";
import { CARD_HEIGHT } from "@/components/ui/card";
import { type SketchDetailUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type SketchMetaCardProps = {
  sketchUi: SketchDetailUi;
  imageUrl?: string;
};

const CK = LOCALE_KEYS.common;

export function SketchMetaCard({ sketchUi, imageUrl }: SketchMetaCardProps) {
  return (
    <ImageCard
      title={translateKey(CK.image)}
      src={imageUrl}
      alt={sketchUi.name}
      height={CARD_HEIGHT.full}
    />
  );
}
