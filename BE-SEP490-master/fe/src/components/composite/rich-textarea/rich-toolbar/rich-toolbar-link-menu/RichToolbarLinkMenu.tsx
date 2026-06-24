import { useEffect, useState } from "react";
import { Dropdown, DROPDOWN_ALIGN } from "../../../dropdown";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { Icon } from "../../../../ui/icon";
import styles from "./RichToolbarLinkMenu.module.css";
import { type RichToolbarState } from "../useRichToolbar";
import { RichToolbarButton } from "../rich-toolbar-button";

type RichToolbarLinkMenuProps = {
  state: RichToolbarState;
};

const LINK_VALIDATION_MESSAGE =
  "Enter a valid URL. Allowed: http, https, mailto, tel, or relative links.";

export function RichToolbarLinkMenu({ state }: RichToolbarLinkMenuProps) {
  const [open, setOpen] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    setUrlInput(state.activeLinkHref ?? "");
    setErrorMessage(null);
  }, [open, state.activeLinkHref]);

  const canApplyCurrentInput = state.canApplyLink(urlInput);

  function handleApplyLink() {
    const applied = state.applyLink(urlInput);
    if (!applied) {
      setErrorMessage(LINK_VALIDATION_MESSAGE);
      return;
    }

    setOpen(false);
  }

  function handleRemoveLink() {
    state.unsetLink();
    setOpen(false);
  }

  return (
    <Dropdown open={open} onOpenChange={setOpen}>
      <Dropdown.Trigger asChild>
        {({ open: isOpen }: { open: boolean }) => (
          <RichToolbarButton
            icon
            active={isOpen || state.linkTriggerActive}
            aria-label="Insert or edit link"
            aria-pressed={state.linkTriggerActive}
            title={state.linkTriggerTitle}
          >
            <Icon name="link" aria-hidden="true" />
          </RichToolbarButton>
        )}
      </Dropdown.Trigger>

      <Dropdown.Content
        align={DROPDOWN_ALIGN.start}
        className={styles.menu}
        portal
      >
        <div className={styles.content}>
          <label htmlFor="rich-toolbar-link-url" className={styles.label}>
            <Text
              as="span"
              textSize={TEXT_SIZES.xs}
              weight={TEXT_WEIGHTS.medium}
            >
              URL
            </Text>
          </label>

          <input
            id="rich-toolbar-link-url"
            type="text"
            value={urlInput}
            className={styles.input}
            placeholder="https://example.com"
            aria-label="Link URL"
            onChange={({ currentTarget }) => {
              setUrlInput(currentTarget.value);
              if (errorMessage) {
                setErrorMessage(null);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleApplyLink();
              }
            }}
          />

          {errorMessage && (
            <Text
              as="span"
              textSize={TEXT_SIZES.xs}
              weight={TEXT_WEIGHTS.medium}
              className={styles.errorText}
            >
              {errorMessage}
            </Text>
          )}

          <div className={styles.actions}>
            <RichToolbarButton
              disabled={!canApplyCurrentInput}
              onClick={handleApplyLink}
              aria-label="Apply link"
              title="Apply link"
            >
              <Text
                as="span"
                textSize={TEXT_SIZES.sm}
                weight={TEXT_WEIGHTS.semibold}
              >
                Apply
              </Text>
            </RichToolbarButton>

            <RichToolbarButton
              disabled={!state.canUnsetLink}
              onClick={handleRemoveLink}
              aria-label="Remove link"
              title="Remove link"
            >
              <Text
                as="span"
                textSize={TEXT_SIZES.sm}
                weight={TEXT_WEIGHTS.semibold}
              >
                Remove
              </Text>
            </RichToolbarButton>
          </div>
        </div>
      </Dropdown.Content>
    </Dropdown>
  );
}
