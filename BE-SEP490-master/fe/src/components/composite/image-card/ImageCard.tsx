import { type ReactNode } from "react";
import { Card, CARD_HEIGHT, type CardHeight } from "../../ui/card";
import {
  IMAGE_FIT,
  IMAGE_RADIUS,
  type ImageFit,
  type ImageRadius,
} from "../../ui/image";
import { ImagePreview } from "./ImagePreview";
import styles from "./ImageCard.module.css";

type ImageCardProps = {
  title?: ReactNode;
  src?: string;
  alt?: string;
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
  height?: CardHeight;
  className?: string;
  imageWrapperClassName?: string;
  children?: ReactNode;
};

export function ImageCard({
  title,
  src,
  alt,
  fit = IMAGE_FIT.contain,
  radius = IMAGE_RADIUS.md,
  aspectRatio = "4/3",
  className,
  imageWrapperClassName,
  height = CARD_HEIGHT.auto,
  children,
}: ImageCardProps) {
  return (
    <Card title={title} className={className} height={height}>
      <ImagePreview
        src={src}
        alt={alt}
        fit={fit}
        radius={radius}
        aspectRatio={aspectRatio}
        imageWrapperClassName={imageWrapperClassName}
        modalTitle={title}
      />

      {children && <div className={styles.actions}>{children}</div>}
    </Card>
  );
}
