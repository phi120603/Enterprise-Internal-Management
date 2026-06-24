import { useContext } from "react";
import { SortableItemContext } from "../sortable-item";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_HEIGHTS,
  BUTTON_RADIUS,
} from "../../button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import styles from "./DragHandle.module.css";
import clsx from "clsx";

type DragHandleProps = {
  className?: string;
};

export function DragHandle({ className }: DragHandleProps) {
  const ctx = useContext(SortableItemContext);

  if (!ctx)
    return (
      <Icon
        name={ICON_KEYS.dragIndicator}
        className={clsx(
          styles.buttonIcon,
          styles.disabledDragHandle,
          className,
        )}
      />
    );

  const { attributes, listeners, setActivatorNodeRef } = ctx;

  return (
    <Button
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
      className={clsx(styles.dragHandle, className)}
      icon
      variant={BUTTON_VARIANTS.ghost}
      height={BUTTON_HEIGHTS.fit}
      radius={BUTTON_RADIUS.sm}
      aria-label="Drag"
      shadow={false}
    >
      <Icon
        name={ICON_KEYS.dragIndicator}
        className={clsx(styles.buttonIcon, styles.dragHandle)}
      />
    </Button>
  );
}
