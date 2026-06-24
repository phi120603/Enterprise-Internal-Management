import { ImageCard } from "@/components/composite/image-card";
import { CARD_HEIGHT } from "@/components/ui/card";
import { type DraftDetailUi } from "@/entities/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type DraftMetaCardProps = {
  draftUi: DraftDetailUi;
  imageUrl?: string;
};

const CK = LOCALE_KEYS.common;

export function DraftMetaCard({
  draftUi: draft,
  imageUrl,
}: DraftMetaCardProps) {
  return (
    <ImageCard
      title={translateKey(CK.image)}
      src={imageUrl}
      alt={draft.name}
      height={CARD_HEIGHT.full}
    />
  );
}
