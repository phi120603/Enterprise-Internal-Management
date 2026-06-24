import { type TableColumn } from "./TableRoot";

type TableColumnOverrides = Omit<TableColumn, "key" | "minWidth"> & {
  minWidth?: TableColumn["minWidth"];
};

type WidthMap = Record<string, number>;

export function createTableColumnBuilder<TWidths extends WidthMap>(
  widths: TWidths,
) {
  function column<TKey extends keyof TWidths & string>(
    key: TKey,
    overrides?: TableColumnOverrides,
  ): TableColumn;
  function column<
    TKey extends string,
    TWidthKey extends keyof TWidths & string,
  >(
    key: TKey,
    widthKey: TWidthKey,
    overrides?: TableColumnOverrides,
  ): TableColumn;
  function column(
    key: string,
    widthKeyOrOverrides?: string | TableColumnOverrides,
    maybeOverrides?: TableColumnOverrides,
  ): TableColumn {
    const hasWidthKey = typeof widthKeyOrOverrides === "string";
    const widthKey = hasWidthKey ? widthKeyOrOverrides : key;
    const overrides = hasWidthKey ? maybeOverrides : widthKeyOrOverrides;

    return {
      key,
      minWidth: widths[widthKey],
      ...overrides,
    };
  }

  return column;
}
