import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { Input } from "../../input";
import { type FilterComponentProps } from "../FilterComponentProps";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import { useFilterItemRowContext } from "../FilterItemRowContext";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type SearchFilterProps = FilterComponentProps<string> & {
  placeholder?: string;
};

export const SearchFilter = forwardRef(function SearchFilter(
  {
    value = "",
    onChange,
    placeholder = translateKey(LOCALE_KEYS.common.searchPlaceholder),
  }: SearchFilterProps,
  ref: React.Ref<ComponentHandle>,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const context = useFilterItemRowContext();

  const handle: ComponentHandle = {
    focus: () => getFirstFocusable(containerRef.current)?.focus(),
    click: () => getFirstFocusable(containerRef.current)?.click(),
  };

  useImperativeHandle(ref, () => handle);

  useEffect(() => {
    context?.register(handle);
  }, [context]);

  return (
    <div ref={containerRef}>
      <Input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
});
