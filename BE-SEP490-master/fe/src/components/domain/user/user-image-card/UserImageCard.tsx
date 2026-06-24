import { type UserDetailUi } from "@/entities/user";
import { ImageCard } from "@/components/composite/image-card";
import { CARD_HEIGHT } from "@/components/ui/card";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type UserImageCardProps = {
  userUi: UserDetailUi;
};

const CK = LOCALE_KEYS.common;

export function UserImageCard({ userUi }: UserImageCardProps) {
  return (
    <ImageCard
      title={translateKey(CK.image)}
      src={userUi.imageUrl}
      alt={userUi.name}
      height={CARD_HEIGHT.full}
    />
  );
}
