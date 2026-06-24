import { type Editor } from "@tiptap/react";
import clsx from "clsx";
import { BUTTON_PADDINGS } from "../../../button";
import { Dropdown, DROPDOWN_ALIGN, DropdownSub } from "../../../dropdown";
import { Heading } from "../../../../typography/heading";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { ArrowToggleIcon, Icon } from "../../../../ui/icon";
import styles from "./RichToolbarMoreMenu.module.css";
import {
  COLOR_OPTIONS,
  HEADING_ACTIONS,
  HIGHLIGHT_OPTIONS,
} from "../RichToolbar.const";
import { getHeadingLevel } from "../richToolbar.util";
import { type RichToolbarState } from "../useRichToolbar";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarMoreMenuProps = {
  editor: Editor;
  state: RichToolbarState;
};

export function RichToolbarMoreMenu({
  editor,
  state,
}: RichToolbarMoreMenuProps) {
  return (
    <Dropdown>
      <Dropdown.Trigger asChild>
        {({ open }: { open: boolean }) => (
          <RichToolbarButton
            icon
            active={open}
            aria-label="More formatting options"
            title="More formatting options"
          >
            <Icon name="more" aria-hidden="true" />
          </RichToolbarButton>
        )}
      </Dropdown.Trigger>

      <Dropdown.Content
        align={DROPDOWN_ALIGN.end}
        className={styles.moreMenu}
        portal
      >
        {/* ── Color ───────────────────────────────────────── */}
        <DropdownSub>
          <DropdownSub.Trigger className={styles.subTrigger}>
            {({ open }: { open: boolean }) => (
              <>
                <span className={styles.subTriggerContent}>
                  <span
                    className={clsx(
                      styles.swatch,
                      !state.activeTextColor && styles.swatchColorDefault,
                    )}
                    style={
                      state.activeTextColor
                        ? { backgroundColor: state.activeTextColor }
                        : undefined
                    }
                    aria-hidden="true"
                  />
                  <Text
                    as="span"
                    textSize={TEXT_SIZES.sm}
                    weight={TEXT_WEIGHTS.semibold}
                  >
                    Color
                  </Text>
                </span>
                <span className={styles.subArrow}>
                  <ArrowToggleIcon open={open} />
                </span>
              </>
            )}
          </DropdownSub.Trigger>

          <DropdownSub.Content className={styles.subContent}>
            {COLOR_OPTIONS.map((option) => {
              const active = state.isColorOptionActive(option);
              const disabled =
                option.value === null
                  ? !state.canUnsetTextColor
                  : !state.canApplyTextColor(option.value);

              return (
                <Dropdown.Item
                  key={option.key}
                  asChild
                  onSelect={() => state.applyTextColor(option.value)}
                  closeOnSelect
                >
                  <RichToolbarButton
                    padding={BUTTON_PADDINGS.md}
                    disabled={disabled}
                    active={active}
                    className={clsx(
                      styles.subItem,
                      active && styles.subItemActive,
                    )}
                    aria-label={
                      option.value === null
                        ? "Reset text color"
                        : `${option.label} text color`
                    }
                    aria-pressed={active}
                  >
                    <span className={styles.subItemContent}>
                      <span
                        className={clsx(
                          styles.swatch,
                          option.value === null && styles.swatchColorDefault,
                        )}
                        style={
                          option.value
                            ? { backgroundColor: option.swatch }
                            : undefined
                        }
                        aria-hidden="true"
                      />
                      <Text
                        as="span"
                        textSize={TEXT_SIZES.sm}
                        weight={TEXT_WEIGHTS.regular}
                      >
                        {option.label}
                      </Text>
                    </span>
                  </RichToolbarButton>
                </Dropdown.Item>
              );
            })}

            <div className={styles.subFooter}>
              <Text
                as="span"
                textSize={TEXT_SIZES.xs}
                weight={TEXT_WEIGHTS.medium}
                className={styles.customLabel}
              >
                Custom
              </Text>
              <input
                type="color"
                value={state.colorInputValue}
                disabled={!state.canApplyCustomColor}
                className={styles.colorInput}
                aria-label="Choose a custom text color"
                title="Choose a custom text color"
                onChange={({ currentTarget }) =>
                  state.applyTextColor(currentTarget.value)
                }
              />
            </div>
          </DropdownSub.Content>
        </DropdownSub>

        {/* ── Highlight ───────────────────────────────────── */}
        <DropdownSub>
          <DropdownSub.Trigger className={styles.subTrigger}>
            {({ open }: { open: boolean }) => (
              <>
                <span className={styles.subTriggerContent}>
                  <span
                    className={clsx(
                      styles.swatch,
                      !state.activeHighlightColor && styles.swatchHighlightNone,
                    )}
                    style={
                      state.activeHighlightColor
                        ? { backgroundColor: state.activeHighlightColor }
                        : undefined
                    }
                    aria-hidden="true"
                  />
                  <Text
                    as="span"
                    textSize={TEXT_SIZES.sm}
                    weight={TEXT_WEIGHTS.semibold}
                  >
                    Highlight
                  </Text>
                </span>
                <span className={styles.subArrow}>
                  <ArrowToggleIcon open={open} />
                </span>
              </>
            )}
          </DropdownSub.Trigger>

          <DropdownSub.Content className={styles.subContent}>
            {HIGHLIGHT_OPTIONS.map((option) => {
              const active = state.isHighlightOptionActive(option);
              const disabled =
                option.value === null
                  ? !state.canUnsetHighlight
                  : !state.canApplyHighlight(option.value);

              return (
                <Dropdown.Item
                  key={option.key}
                  asChild
                  onSelect={() => state.applyHighlight(option.value)}
                  closeOnSelect
                >
                  <RichToolbarButton
                    padding={BUTTON_PADDINGS.md}
                    disabled={disabled}
                    active={active}
                    className={clsx(
                      styles.subItem,
                      active && styles.subItemActive,
                    )}
                    aria-label={
                      option.value === null
                        ? "Remove highlight"
                        : `${option.label} highlight`
                    }
                    aria-pressed={active}
                  >
                    <span className={styles.subItemContent}>
                      <span
                        className={clsx(
                          styles.swatch,
                          option.value === null && styles.swatchHighlightNone,
                        )}
                        style={
                          option.value
                            ? { backgroundColor: option.swatch }
                            : undefined
                        }
                        aria-hidden="true"
                      />
                      <Text
                        as="span"
                        textSize={TEXT_SIZES.sm}
                        weight={TEXT_WEIGHTS.regular}
                      >
                        {option.label}
                      </Text>
                    </span>
                  </RichToolbarButton>
                </Dropdown.Item>
              );
            })}

            <div className={styles.subFooter}>
              <Text
                as="span"
                textSize={TEXT_SIZES.xs}
                weight={TEXT_WEIGHTS.medium}
                className={styles.customLabel}
              >
                Custom
              </Text>
              <input
                type="color"
                value={state.highlightInputValue}
                disabled={!state.canApplyCustomHighlight}
                className={styles.colorInput}
                aria-label="Choose a custom highlight color"
                title="Choose a custom highlight color"
                onChange={({ currentTarget }) =>
                  state.applyHighlight(currentTarget.value)
                }
              />
            </div>
          </DropdownSub.Content>
        </DropdownSub>

        {/* ── Paragraph / Heading ─────────────────────────── */}
        <DropdownSub>
          <DropdownSub.Trigger className={styles.subTrigger}>
            {({ open }: { open: boolean }) => (
              <>
                <Text
                  as="span"
                  textSize={TEXT_SIZES.sm}
                  weight={TEXT_WEIGHTS.semibold}
                >
                  {state.activeHeadingAction.menuLabel ??
                    state.activeHeadingAction.label}
                </Text>
                <span className={styles.subArrow}>
                  <ArrowToggleIcon open={open} />
                </span>
              </>
            )}
          </DropdownSub.Trigger>

          <DropdownSub.Content className={styles.subContent}>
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
                      <span className={styles.headingCheck}>
                        {active && <Icon name="checkmark" aria-hidden="true" />}
                      </span>
                      {headingLevel ? (
                        <Heading
                          level={headingLevel}
                          weight={TEXT_WEIGHTS.regular}
                          className={styles.headingLabel}
                          aria-hidden="true"
                        >
                          {action.menuLabel}
                        </Heading>
                      ) : (
                        <Text
                          as="span"
                          textSize={TEXT_SIZES.sm}
                          weight={TEXT_WEIGHTS.regular}
                          className={styles.headingLabel}
                        >
                          {action.menuLabel}
                        </Text>
                      )}
                    </span>
                  </RichToolbarButton>
                </Dropdown.Item>
              );
            })}
          </DropdownSub.Content>
        </DropdownSub>
      </Dropdown.Content>
    </Dropdown>
  );
}
