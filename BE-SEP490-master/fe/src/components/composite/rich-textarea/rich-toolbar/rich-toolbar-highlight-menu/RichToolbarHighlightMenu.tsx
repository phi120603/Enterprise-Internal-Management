import clsx from "clsx";
import { BUTTON_PADDINGS } from "../../../button";
import { Dropdown, DROPDOWN_ALIGN } from "../../../dropdown";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { ArrowToggleIcon } from "../../../../ui/icon";
import styles from "./RichToolbarHighlightMenu.module.css";
import { HIGHLIGHT_OPTIONS } from "../RichToolbar.const";
import { type RichToolbarState } from "../useRichToolbar";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarHighlightMenuProps = {
  state: RichToolbarState;
};

export function RichToolbarHighlightMenu({
  state,
}: RichToolbarHighlightMenuProps) {
  return (
    <Dropdown>
      <Dropdown.Trigger asChild>
        {({ open }: { open: boolean }) => (
          <RichToolbarButton
            active={state.highlightTriggerActive}
            className={clsx(styles.highlightTrigger)}
            aria-label="Text highlight"
            aria-pressed={state.highlightTriggerActive}
            title={state.highlightTriggerTitle}
          >
            <span className={styles.highlightTriggerContent}>
              <span
                className={clsx(
                  styles.highlightSwatch,
                  !state.activeHighlightColor && styles.highlightSwatchNone,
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
                className={clsx(styles.triggerLabel)}
              >
                {/* {state.highlightTriggerLabel} */}
                Highlight
              </Text>
            </span>

            <span className={styles.collapseIcon}>
              <ArrowToggleIcon open={open} />
            </span>
          </RichToolbarButton>
        )}
      </Dropdown.Trigger>

      <Dropdown.Content
        align={DROPDOWN_ALIGN.start}
        className={styles.highlightMenu}
        portal
      >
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
                  styles.highlightItem,
                  active && styles.highlightItemActive,
                )}
                aria-label={
                  option.value === null
                    ? "Remove highlight"
                    : `${option.label} highlight`
                }
                aria-pressed={active}
                title={
                  option.value === null
                    ? "Remove highlight"
                    : `${option.label} highlight`
                }
              >
                <span className={styles.highlightItemContent}>
                  <span
                    className={clsx(
                      styles.highlightSwatch,
                      option.value === null && styles.highlightSwatchNone,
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
                    className={styles.highlightItemLabel}
                  >
                    {option.label}
                  </Text>
                </span>
              </RichToolbarButton>
            </Dropdown.Item>
          );
        })}

        <div className={styles.highlightMenuFooter}>
          <Text
            as="span"
            textSize={TEXT_SIZES.xs}
            weight={TEXT_WEIGHTS.medium}
            className={styles.customHighlightLabel}
          >
            Custom
          </Text>

          <input
            type="color"
            value={state.highlightInputValue}
            disabled={!state.canApplyCustomHighlight}
            className={styles.highlightInput}
            aria-label="Choose a custom highlight color"
            title="Choose a custom highlight color"
            onChange={({ currentTarget }) =>
              state.applyHighlight(currentTarget.value)
            }
          />
        </div>
      </Dropdown.Content>
    </Dropdown>
  );
}
