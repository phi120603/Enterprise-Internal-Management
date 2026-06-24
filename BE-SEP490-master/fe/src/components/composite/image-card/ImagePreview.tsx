import { useState, type ReactNode } from "react";
import {
  Image,
  IMAGE_FIT,
  IMAGE_RADIUS,
  type ImageFit,
  type ImageRadius,
} from "../../ui/image";
import { Modal, MODAL_WIDTH } from "../feedback/modal/Modal";
import styles from "./ImageCard.module.css";

type ImagePreviewProps = {
  src?: string;
  alt?: string;
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
  imageWrapperClassName?: string;
  modalTitle?: ReactNode;
};

export function ImagePreview({
  src,
  alt,
  fit = IMAGE_FIT.contain,
  radius = IMAGE_RADIUS.md,
  aspectRatio = "4/3",
  imageWrapperClassName,
  modalTitle,
}: ImagePreviewProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const isPreviewable = !!src;

  return (
    <>
      <div
        className={isPreviewable ? styles.imageWrapper : imageWrapperClassName}
        onClick={isPreviewable ? () => setIsPreviewOpen(true) : undefined}
        role={isPreviewable ? "button" : undefined}
        tabIndex={isPreviewable ? 0 : undefined}
        onKeyDown={
          isPreviewable
            ? (e) => e.key === "Enter" && setIsPreviewOpen(true)
            : undefined
        }
      >
        <Image
          src={src}
          alt={alt}
          fit={fit}
          radius={radius}
          aspectRatio={aspectRatio}
          wrapperClassName={isPreviewable ? undefined : imageWrapperClassName}
        />
      </div>

      {isPreviewable && (
        <Modal
          open={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          title={modalTitle}
          width={MODAL_WIDTH.lg}
        >
          <img src={src} alt={alt} className={styles.previewImage} />
        </Modal>
      )}
    </>
  );
}
