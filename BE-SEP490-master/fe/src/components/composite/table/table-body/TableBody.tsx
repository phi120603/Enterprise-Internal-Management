import { type HTMLAttributes } from "react";

type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;

export function TableBody({ children, ...rest }: TableBodyProps) {
  return <tbody {...rest}>{children}</tbody>;
}
