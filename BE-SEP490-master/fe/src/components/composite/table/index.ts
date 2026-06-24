import { TableRoot } from "./TableRoot";
import { TableHeader } from "./table-header";
import { TableHead } from "./table-head";
import { TableBody } from "./table-body";
import { TableRow } from "./table-row";
import { TableCell } from "./table-cell";
import { TableWrapper } from "./table-wrapper";
import { TableImageCell } from "./table-image-cell";
import { TableIndexLinkCell } from "./table-index-link-cell";
import { TableImageLinkCell } from "./table-image-link-cell";

type TableComponent = typeof TableRoot & {
  Header: typeof TableHeader;
  Head: typeof TableHead;
  Body: typeof TableBody;
  Row: typeof TableRow;
  ImageCell: typeof TableImageCell;
  Cell: typeof TableCell;
  Wrapper: typeof TableWrapper;
  IndexLinkCell: typeof TableIndexLinkCell;
  ImageLinkCell: typeof TableImageLinkCell;
};

const Table = TableRoot as TableComponent;

Table.Header = TableHeader;
Table.Head = TableHead;
Table.Body = TableBody;
Table.Row = TableRow;
Table.ImageCell = TableImageCell;
Table.Cell = TableCell;
Table.Wrapper = TableWrapper;
Table.IndexLinkCell = TableIndexLinkCell;
Table.ImageLinkCell = TableImageLinkCell;

export { Table };
export { TABLE_CELL_ALIGN, type TableCellAlign } from "./TableRoot";
export { createTableColumnBuilder } from "./table-column.util";
export * from "./table-fallback-row";
export { TableDemo } from "./TableDemo";
