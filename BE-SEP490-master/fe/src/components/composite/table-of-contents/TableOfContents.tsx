import { type ReactNode, useState } from "react";
import clsx from "clsx";
import { Dropdown, DROPDOWN_ALIGN } from "../dropdown";
import { Modal } from "../feedback/modal";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./TableOfContents.module.css";
import { Heading } from "@/components/typography/heading";

export type TocEntry = {
  id: string;
  label: string;
  level: 1 | 2 | 3;
  /** When true, renders as a non-clickable section label (no scroll anchor). */
  noLink?: boolean;
};

type TriggerProps = { active: boolean };

type TableOfContentsProps = {
  entries: TocEntry[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: (props: TriggerProps) => ReactNode;
};

function navigate(id: string, onClose: () => void) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
  onClose();
}

export function TableOfContents({
  entries,
  open,
  onOpenChange,
  trigger,
}: TableOfContentsProps) {
  const isFullScreen = useModalFullScreen();
  const [isEntryHovered, setIsEntryHovered] = useState(false);

  const entryList = (
    <div className={styles.entryList}>
      {entries.map((entry) =>
        entry.noLink ? (
          <div
            key={entry.id}
            className={clsx(
              styles.entry,
              styles.entry_noLink,
              entry.level === 1 && styles.entry_level1,
              entry.level === 2 && styles.entry_level2,
              entry.level === 3 && styles.entry_level3,
            )}
          >
            {entry.label}
          </div>
        ) : (
          <button
            key={entry.id}
            type="button"
            className={clsx(
              styles.entry,
              entry.level === 1 && styles.entry_level1,
              entry.level === 2 && styles.entry_level2,
              entry.level === 3 && styles.entry_level3,
            )}
            onClick={() => navigate(entry.id, () => onOpenChange(false))}
          >
            {entry.label}
          </button>
        ),
      )}
    </div>
  );

  if (isFullScreen) {
    return (
      <>
        <div onClick={() => onOpenChange(!open)}>
          {trigger({ active: open })}
        </div>
        <Modal
          open={open}
          onClose={() => onOpenChange(false)}
          title={translateKey(LOCALE_KEYS.common.tableOfContents)}
          fullScreen
        >
          {entryList}
        </Modal>
      </>
    );
  }

  return (
    <Dropdown open={open} onOpenChange={onOpenChange}>
      <Dropdown.Trigger asChild>
        <div>{trigger({ active: open || isEntryHovered })}</div>
      </Dropdown.Trigger>

      <Dropdown.Content align={DROPDOWN_ALIGN.end} className={styles.panel}>
        <div
          onMouseEnter={() => setIsEntryHovered(true)}
          onMouseLeave={() => setIsEntryHovered(false)}
        >
          <div className={styles.panelHeader}>
            <Heading level={3}>
              {translateKey(LOCALE_KEYS.common.tableOfContents)}
            </Heading>
          </div>
          {entries.map((entry) =>
            entry.noLink ? (
              <div
                key={entry.id}
                className={clsx(
                  styles.entry,
                  styles.entry_noLink,
                  entry.level === 1 && styles.entry_level1,
                  entry.level === 2 && styles.entry_level2,
                  entry.level === 3 && styles.entry_level3,
                )}
              >
                {entry.label}
              </div>
            ) : (
              <Dropdown.Item
                key={entry.id}
                onSelect={() => navigate(entry.id, () => onOpenChange(false))}
                closeOnSelect={false}
                className={clsx(
                  styles.entry,
                  entry.level === 1 && styles.entry_level1,
                  entry.level === 2 && styles.entry_level2,
                  entry.level === 3 && styles.entry_level3,
                )}
                asChild
              >
                <button type="button">{entry.label}</button>
              </Dropdown.Item>
            ),
          )}
        </div>
      </Dropdown.Content>
    </Dropdown>
  );
}
