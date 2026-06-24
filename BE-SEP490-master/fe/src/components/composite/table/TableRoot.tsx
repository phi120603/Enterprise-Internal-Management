import styles from "./Table.module.css";
import clsx from "clsx";
import { type ReactNode } from "react";
import { useListCardView } from "@/hooks/ui";

export const TABLE_CELL_ALIGN = {
  left: "left",
  center: "center",
  right: "right",
} as const;

export type TableCellAlign =
  (typeof TABLE_CELL_ALIGN)[keyof typeof TABLE_CELL_ALIGN];

export type TableColumn = {
  key: string;
  minWidth?: string | number;
  maxWidth?: string | number;
  width?: string | number;
};

type TableRootProps = {
  children: ReactNode;
  columns?: TableColumn[];
  fullWidth?: boolean;
  responsiveColumns?: boolean;
};

function parsePxWidth(width?: string | number) {
  if (typeof width === "number") {
    return width;
  }

  if (typeof width !== "string") {
    return 0;
  }

  const match = width.trim().match(/^(\d+(?:\.\d+)?)px$/i);
  return match ? Number(match[1]) : 0;
}

export function TableRoot({
  children,
  columns,
  fullWidth = true,
  responsiveColumns = true,
}: TableRootProps) {
  const showCardView = useListCardView();
  const stripColumns = responsiveColumns && showCardView;
  const minTableWidth = columns?.reduce(
    (total, col) => total + parsePxWidth(col.minWidth),
    0,
  );

  return (
    <table
      className={clsx(styles.table, fullWidth && styles.fullWidth)}
      style={
        !stripColumns && minTableWidth && minTableWidth > 0
          ? { minWidth: `${minTableWidth}px` }
          : undefined
      }
    >
      {columns && !stripColumns && (
        <colgroup>
          {columns.map((col) => (
            <col
              key={col.key}
              style={{
                minWidth: col.minWidth,
                maxWidth: col.maxWidth,
                width: col.width,
              }}
            />
          ))}
        </colgroup>
      )}

      {children}
    </table>
  );
}
