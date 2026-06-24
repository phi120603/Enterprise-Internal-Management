import { ImageCard } from "@/components/composite/image-card/ImageCard";
import { TakePhotoButton } from "@/components/composite/buttons/take-photo-button";
import { CARD_HEIGHT, type CardHeight } from "@/components/ui/card";
import { type ImageFit, type ImageRadius } from "@/components/ui/image";
import { useIconButton } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ImageCaptureCardProps = {
  src?: string;
  alt?: string;
  title?: string;
  height?: CardHeight;
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
  className?: string;
  imageWrapperClassName?: string;
  onTakePhoto?: () => void;
};

const CK = LOCALE_KEYS.common;

export function ImageCaptureCard({
  src,
  alt,
  title,
  height = CARD_HEIGHT.full,
  fit,
  radius,
  aspectRatio,
  className,
  imageWrapperClassName,
  onTakePhoto,
}: ImageCaptureCardProps) {
  const iconOnly = useIconButton();

  return (
    <ImageCard
      title={title ?? translateKey(CK.image)}
      src={src}
      alt={alt}
      height={height}
      fit={fit}
      radius={radius}
      aspectRatio={aspectRatio}
      className={className}
      imageWrapperClassName={imageWrapperClassName}
    >
      {onTakePhoto && (
        <TakePhotoButton onClick={onTakePhoto} iconOnly={iconOnly} />
      )}
    </ImageCard>
  );
}
