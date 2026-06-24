import clsx from "clsx";
import { BUTTON_PADDINGS } from "../../../button";
import { Dropdown, DROPDOWN_ALIGN } from "../../../dropdown";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { ArrowToggleIcon } from "../../../../ui/icon";
import styles from "./RichToolbarColorMenu.module.css";
import { COLOR_OPTIONS } from "../RichToolbar.const";
import { type RichToolbarState } from "../useRichToolbar";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarColorMenuProps = {
  state: RichToolbarState;
};

export function RichToolbarColorMenu({ state }: RichToolbarColorMenuProps) {
  return (
    <Dropdown>
      <Dropdown.Trigger asChild>
        {({ open }: { open: boolean }) => (
          <RichToolbarButton
            active={state.colorTriggerActive}
            className={clsx(styles.colorTrigger)}
            aria-label="Text color"
            aria-pressed={state.colorTriggerActive}
            title={state.colorTriggerTitle}
          >
            <span className={styles.colorTriggerContent}>
              <span
                className={clsx(
                  styles.colorSwatch,
                  !state.activeTextColor && styles.colorSwatchDefault,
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
                className={clsx(styles.triggerLabel)}
              >
                {/* {state.colorTriggerLabel} */}
                Color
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
        className={styles.colorMenu}
        portal
      >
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
                  styles.colorItem,
                  active && styles.colorItemActive,
                )}
                aria-label={
                  option.value === null
                    ? "Reset text color"
                    : `${option.label} text color`
                }
                aria-pressed={active}
                title={
                  option.value === null
                    ? "Reset text color"
                    : `${option.label} text color`
                }
              >
                <span className={styles.colorItemContent}>
                  <span
                    className={clsx(
                      styles.colorSwatch,
                      option.value === null && styles.colorSwatchDefault,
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
                    className={styles.colorItemLabel}
                  >
                    {option.label}
                  </Text>
                </span>
              </RichToolbarButton>
            </Dropdown.Item>
          );
        })}

        <div className={styles.colorMenuFooter}>
          <Text
            as="span"
            textSize={TEXT_SIZES.xs}
            weight={TEXT_WEIGHTS.medium}
            className={styles.customColorLabel}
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
      </Dropdown.Content>
    </Dropdown>
  );
}
