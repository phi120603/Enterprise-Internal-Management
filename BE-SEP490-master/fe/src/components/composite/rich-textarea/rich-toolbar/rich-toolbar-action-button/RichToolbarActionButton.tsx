import { type Editor } from "@tiptap/react";
import clsx from "clsx";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { Icon } from "../../../../ui/icon";
import styles from "./RichToolbarActionButton.module.css";
import { type ToolbarAction } from "../RichToolbar.const";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarActionButtonProps = {
  editor: Editor;
  action: ToolbarAction;
};

export function RichToolbarActionButton({
  editor,
  action,
}: RichToolbarActionButtonProps) {
  const active = action.isActive(editor);
  const disabled = !action.canRun(editor);

  return (
    <>
      {action.icon ? (
        <RichToolbarButton
          icon
          disabled={disabled}
          active={active}
          onClick={() => action.run(editor)}
          aria-label={action.ariaLabel}
          aria-pressed={active}
          title={action.ariaLabel}
        >
          <Icon name={action.icon} className={styles.buttonIcon} />
        </RichToolbarButton>
      ) : (
        <RichToolbarButton
          disabled={disabled}
          active={active}
          onClick={() => action.run(editor)}
          aria-label={action.ariaLabel}
          aria-pressed={active}
          title={action.ariaLabel}
        >
          <Text
            as="span"
            textSize={TEXT_SIZES.sm}
            weight={TEXT_WEIGHTS.semibold}
            className={clsx(
              styles.label,
              action.key === "italic" && styles.labelItalic,
              action.key === "underline" && styles.labelUnderline,
              action.key === "strike" && styles.labelStrike,
            )}
          >
            {action.label}
          </Text>
        </RichToolbarButton>
      )}
    </>
  );
}
