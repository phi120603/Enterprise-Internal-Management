import { type ReactNode } from "react";
import { TABLE_CELL_ALIGN } from "../TableRoot";
import { Link } from "@/components/ui/navigation/Link";
import { LINK_TEXT_SIZES } from "@/components/ui/navigation/Anchor";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";

type LinkComponentProps = React.ComponentProps<typeof Link>;

type TableIndexLinkCellProps = {
  to?: string;
  disabled?: boolean;
  state?: unknown;
  align?: (typeof TABLE_CELL_ALIGN)[keyof typeof TABLE_CELL_ALIGN];
  textSize?: LinkComponentProps["textSize"];
  weight?: LinkComponentProps["weight"];
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
};

export function TableIndexLinkCell({
  to,
  disabled = false,
  state,
  textSize = LINK_TEXT_SIZES.sm,
  weight,
  onClick,
  children,
}: TableIndexLinkCellProps) {
  return to && !disabled ? (
    <Link
      to={to}
      state={state}
      textSize={textSize}
      weight={weight}
      onClick={onClick}
    >
      {children}
    </Link>
  ) : (
    <Text
      textSize={textSize ?? TABLE_TYPOGRAPHY.cell.size}
      weight={weight ?? TABLE_TYPOGRAPHY.cell.weight}
    >
      {children}
    </Text>
  );
}
