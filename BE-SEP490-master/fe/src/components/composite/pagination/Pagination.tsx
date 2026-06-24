import styles from "./Pagination.module.css";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_PADDINGS,
  BUTTON_HEIGHTS,
} from "../button/Button";
import { ICON_KEYS, Icon } from "../../ui/icon";
import clsx from "clsx";
import { getPageNumbers } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

const CK = LOCALE_KEYS.common;

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(page, totalPages);

  return (
    <div className={clsx(styles.container, className)}>
      <Button
        icon
        variant={BUTTON_VARIANTS.ghost}
        shadow={false}
        height={BUTTON_HEIGHTS.sm}
        disabled={page === 1}
        className={styles.buttonIcon}
        onClick={() => onPageChange(1)}
        aria-label={translateKey(CK.paginationFirstPage)}
      >
        <Icon name={ICON_KEYS.goFirst} />
      </Button>

      <Button
        icon
        variant={BUTTON_VARIANTS.ghost}
        shadow={false}
        height={BUTTON_HEIGHTS.sm}
        disabled={page === 1}
        className={styles.buttonIcon}
        onClick={() => onPageChange(page - 1)}
        aria-label={translateKey(CK.paginationPreviousPage)}
      >
        <Icon name={ICON_KEYS.goBefore} />
      </Button>

      <div className={styles.pages}>
        {pages.map((pageNumber) => (
          <Button
            key={pageNumber}
            variant={
              pageNumber === page
                ? BUTTON_VARIANTS.primaryGradient
                : BUTTON_VARIANTS.ghost
            }
            padding={BUTTON_PADDINGS.sm}
            height={BUTTON_HEIGHTS.sm}
            onClick={() => onPageChange(pageNumber)}
            className={clsx(styles.buttonIcon, {
              [styles.currentPage]: pageNumber === page,
            })}
          >
            {pageNumber}
          </Button>
        ))}
      </div>

      <Button
        icon
        variant={BUTTON_VARIANTS.ghost}
        shadow={false}
        height={BUTTON_HEIGHTS.sm}
        disabled={page === totalPages}
        className={styles.buttonIcon}
        onClick={() => onPageChange(page + 1)}
        aria-label={translateKey(CK.paginationNextPage)}
      >
        <Icon name={ICON_KEYS.goNext} />
      </Button>

      <Button
        icon
        variant={BUTTON_VARIANTS.ghost}
        shadow={false}
        height={BUTTON_HEIGHTS.sm}
        disabled={page === totalPages}
        className={styles.buttonIcon}
        onClick={() => onPageChange(totalPages)}
        aria-label={translateKey(CK.paginationLastPage)}
      >
        <Icon name={ICON_KEYS.goLast} />
      </Button>
    </div>
  );
}
