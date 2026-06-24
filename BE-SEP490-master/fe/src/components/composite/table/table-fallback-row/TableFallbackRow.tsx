import { TableRow } from "../table-row";
import { TableCell } from "../table-cell";
import { Text } from "../../../typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";

type TableFallbackRowProps = {
  colSpan: number;
  message: string;
};

export function TableFallbackRow({ colSpan, message }: TableFallbackRowProps) {
  return (
    <TableRow hoverable={false}>
      <TableCell colSpan={colSpan}>
        <Text
          textSize={TABLE_TYPOGRAPHY.cell.size}
          weight={TABLE_TYPOGRAPHY.cell.weight}
        >
          {message}
        </Text>
      </TableCell>
    </TableRow>
  );
}
