import clsx from "clsx";
import { Dropdown, type DropdownContentProps } from "../../dropdown";
import { Sortable } from "../../sortable";
import { useSortDropdownContext } from "../SortDropdownContext";
import { SortItem } from "./sort-item";
import { type SortConfig, SORT_DIRECTION } from "@/types";
import styles from "./SortDropdownContent.module.css";
import { SortDropdownActions } from "./sort-dropdown-actions";
import {
  Divider,
  DIVIDER_ORIENTATION,
  DIVIDER_SIZE,
  DIVIDER_THICKNESS,
} from "../../../ui/divider";

type SortDropdownContentProps = Omit<DropdownContentProps, "children">;

export function SortDropdownContent<TSort extends string>({
  className,
  ...props
}: SortDropdownContentProps) {
  const { config, sorts, setSorts } = useSortDropdownContext<TSort>();

  const active = sorts
    .map((sort) => config.find((c) => c.field === sort.field))
    .filter(Boolean) as SortConfig<TSort>[];

  const inactive = config.filter(
    (configItem) => !sorts.some((sort) => sort.field === configItem.field),
  );

  return (
    <Dropdown.Content {...props} className={clsx(styles.content, className)}>
      <div className={styles.itemsViewport}>
        <Sortable<SortConfig<TSort>>
          items={active}
          setItems={(newOrder) => {
            const newSorts = newOrder.map((item) => ({
              field: item.field,
              direction:
                sorts.find((sort) => sort.field === item.field)?.direction ??
                SORT_DIRECTION.ascending,
            }));

            setSorts(newSorts);
          }}
          getId={(item) => item.field}
          overlay={
            <Sortable.Overlay<SortConfig<TSort>>
              renderItem={(item) => (
                <SortItem
                  field={item.field}
                  label={item.label}
                  optionType={item.optionType}
                  stacked={item.stacked}
                />
              )}
            />
          }
        >
          {active.map((item) => (
            <Sortable.Item key={item.field} id={item.field}>
              <SortItem
                field={item.field}
                label={item.label}
                optionType={item.optionType}
                stacked={item.stacked}
              />
            </Sortable.Item>
          ))}
        </Sortable>

        {inactive.length > 0 && (
          <>
            {active.length > 0 && (
              <Divider
                orientation={DIVIDER_ORIENTATION.horizontal}
                size={DIVIDER_SIZE.full}
                thickness={DIVIDER_THICKNESS.lg}
              />
            )}

            {inactive.map((item) => (
              <SortItem
                key={item.field}
                field={item.field}
                label={item.label}
                optionType={item.optionType}
                stacked={item.stacked}
              />
            ))}
          </>
        )}
      </div>

      <Divider
        orientation={DIVIDER_ORIENTATION.horizontal}
        size={DIVIDER_SIZE.full}
        thickness={DIVIDER_THICKNESS.lg}
      />

      <SortDropdownActions />
    </Dropdown.Content>
  );
}
