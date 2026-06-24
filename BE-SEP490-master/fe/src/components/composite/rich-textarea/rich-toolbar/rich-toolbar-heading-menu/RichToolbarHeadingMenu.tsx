import { type Editor } from "@tiptap/react";
import clsx from "clsx";
import { BUTTON_PADDINGS } from "../../../button";
import { Dropdown, DROPDOWN_ALIGN } from "../../../dropdown";
import { Heading } from "../../../../typography/heading";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { ArrowToggleIcon, Icon } from "../../../../ui/icon";
import styles from "./RichToolbarHeadingMenu.module.css";
import { HEADING_ACTIONS, type ToolbarAction } from "../RichToolbar.const";
import { getHeadingLevel } from "../richToolbar.util";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarHeadingMenuProps = {
  editor: Editor;
  activeHeadingAction: ToolbarAction;
  headingTriggerActive: boolean;
};

export function RichToolbarHeadingMenu({
  editor,
  activeHeadingAction,
  headingTriggerActive,
}: RichToolbarHeadingMenuProps) {
  return (
    <Dropdown>
      <Dropdown.Trigger asChild>
        {({ open }: { open: boolean }) => (
          <RichToolbarButton
            active={headingTriggerActive}
            className={clsx(styles.headingTrigger)}
            aria-label="Heading level"
            aria-pressed={headingTriggerActive}
            title={`Current block style: ${activeHeadingAction.menuLabel}`}
          >
            <Text
              as="span"
              textSize={TEXT_SIZES.sm}
              weight={TEXT_WEIGHTS.semibold}
              className={clsx(styles.triggerLabel)}
            >
              {activeHeadingAction.menuLabel ?? activeHeadingAction.label}
            </Text>

            <span className={styles.collapseIcon}>
              <ArrowToggleIcon open={open} />
            </span>
          </RichToolbarButton>
        )}
      </Dropdown.Trigger>

      <Dropdown.Content
        align={DROPDOWN_ALIGN.start}
        className={styles.headingMenu}
        portal
      >
        {HEADING_ACTIONS.map((action) => {
          const active = action.isActive(editor);
          const disabled = !action.canRun(editor);
          const headingLevel = getHeadingLevel(action);

          return (
            <Dropdown.Item
              key={action.key}
              asChild
              onSelect={() => action.run(editor)}
              closeOnSelect
            >
              <RichToolbarButton
                padding={BUTTON_PADDINGS.md}
                disabled={disabled}
                active={active}
                className={clsx(
                  styles.headingItem,
                  active && styles.headingItemActive,
                )}
                aria-label={action.ariaLabel}
                aria-pressed={active}
                title={
                  action.shortcut
                    ? `${action.ariaLabel} (${action.shortcut})`
                    : action.ariaLabel
                }
              >
                <span className={styles.headingItemContent}>
                  <span className={styles.headingItemCheck}>
                    {active && <Icon name="checkmark" aria-hidden="true" />}
                  </span>

                  <span className={styles.headingItemLabelWrapper}>
                    {headingLevel ? (
                      <Heading
                        level={headingLevel}
                        weight={TEXT_WEIGHTS.regular}
                        className={styles.headingItemLabel}
                        aria-hidden="true"
                      >
                        {action.menuLabel}
                      </Heading>
                    ) : (
                      <Text
                        as="span"
                        textSize={TEXT_SIZES.sm}
                        weight={TEXT_WEIGHTS.regular}
                        className={styles.headingItemLabel}
                      >
                        {action.menuLabel}
                      </Text>
                    )}
                  </span>

                  {action.shortcut && (
                    <Text
                      as="span"
                      textSize={TEXT_SIZES.xs}
                      weight={TEXT_WEIGHTS.medium}
                      className={styles.headingShortcut}
                    >
                      {action.shortcut}
                    </Text>
                  )}
                </span>
              </RichToolbarButton>
            </Dropdown.Item>
          );
        })}
      </Dropdown.Content>
    </Dropdown>
  );
}
