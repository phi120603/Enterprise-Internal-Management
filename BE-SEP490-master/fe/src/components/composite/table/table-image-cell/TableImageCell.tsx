import clsx from "clsx";
import { type TdHTMLAttributes } from "react";
import { Image, type ImageFit, type ImageRadius } from "../../../ui/image";
import styles from "./TableImageCell.module.css";

type TableImageCellProps = TdHTMLAttributes<HTMLTableCellElement> & {
  src?: string;
  alt?: string;
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
};

export function TableImageCell({
  src,
  alt,
  fit,
  radius,
  aspectRatio = "1 / 1",
  className,
  ...rest
}: TableImageCellProps) {
  return (
    <td {...rest} className={clsx(styles.imageCell, className)}>
      <Image
        src={src}
        alt={alt}
        fit={fit}
        radius={radius}
        aspectRatio={aspectRatio}
      />
    </td>
  );
}
