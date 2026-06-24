import clsx from "clsx";
import { type TdHTMLAttributes, type ReactNode } from "react";
import { TableCell } from "../table-cell";
import { TABLE_CELL_ALIGN } from "../TableRoot";
import { Image, type ImageFit, type ImageRadius } from "../../../ui/image";
import { Link } from "@/components/ui/navigation/Link";
import styles from "./TableImageLinkCell.module.css";

type TableImageLinkCellProps = TdHTMLAttributes<HTMLTableCellElement> & {
  to?: string;
  disabled?: boolean;
  state?: unknown;
  src?: string;
  alt?: string;
  fit?: ImageFit;
  radius?: ImageRadius;
  aspectRatio?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  fallback?: ReactNode;
};

export function TableImageLinkCell({
  to,
  disabled = false,
  state,
  src,
  alt,
  fit,
  radius,
  aspectRatio = "1 / 1",
  onClick,
  fallback,
  className,
  ...rest
}: TableImageLinkCellProps) {
  const content = (
    <Image
      src={src}
      alt={alt}
      fit={fit}
      radius={radius}
      aspectRatio={aspectRatio}
      wrapperClassName={styles.imageWrapper}
    />
  );

  return (
    <TableCell
      {...rest}
      align={TABLE_CELL_ALIGN.center}
      noPadding
      className={clsx(styles.cell, className)}
    >
      {to && !disabled ? (
        <Link
          to={to}
          state={state}
          onClick={onClick}
          className={clsx(styles.frame, styles.link)}
          aria-label={alt}
        >
          {content}
        </Link>
      ) : (
        <div className={clsx(styles.frame, styles.disabled)}>
          {fallback ?? content}
        </div>
      )}
    </TableCell>
  );
}
