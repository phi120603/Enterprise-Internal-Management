import { type Editor } from "@tiptap/react";
import clsx from "clsx";
import styles from "./RichToolbar.module.css";
import { INLINE_ACTIONS, LIST_ACTIONS } from "./RichToolbar.const";
import { RichToolbarActionButton } from "./rich-toolbar-action-button";
import { RichToolbarColorMenu } from "./rich-toolbar-color-menu";
import { RichToolbarHighlightMenu } from "./rich-toolbar-highlight-menu";
import { RichToolbarHeadingMenu } from "./rich-toolbar-heading-menu";
import { RichToolbarLinkMenu } from "./rich-toolbar-link-menu";
import { RichToolbarMoreMenu } from "./rich-toolbar-more-menu";
import { useRichToolbar } from "./useRichToolbar";
import { useToolbarRowBreak } from "./useToolbarRowBreak";
import { useBreakpoint } from "@/hooks/ui/breakpoint/useBreakpoint";
import {
  Divider,
  DIVIDER_ORIENTATION,
  DIVIDER_SIZE,
  DIVIDER_THICKNESS,
} from "@/components/ui/divider";

type RichToolbarProps = {
  editor: Editor | null;
  className?: string;
  wrap?: boolean;
};

export function RichToolbar({ editor, className, wrap }: RichToolbarProps) {
  const toolbarState = useRichToolbar(editor);
  const isBelowXs = useBreakpoint("xs");
  const { containerRef, setItemRef, isFirstOnRow } = useToolbarRowBreak(
    wrap ?? false,
  );

  if (!editor || !toolbarState) {
    return null;
  }

  const showDivider = (i: number) => !isFirstOnRow(i);

  return (
    <div
      ref={containerRef}
      className={clsx(styles.toolbar, wrap && styles.wrap, className)}
      role="toolbar"
      aria-label="Rich text formatting toolbar"
    >
      <div className={styles.group}>
        {INLINE_ACTIONS.map((action) => (
          <RichToolbarActionButton
            key={action.key}
            editor={editor}
            action={action}
          />
        ))}
        <RichToolbarLinkMenu state={toolbarState} />
      </div>

      {!isBelowXs && (
        <>
          <div ref={setItemRef(0)} className={styles.groupUnit}>
            <Divider
              orientation={DIVIDER_ORIENTATION.vertical}
              size={DIVIDER_SIZE.fixed}
              thickness={DIVIDER_THICKNESS.sm}
              className={!showDivider(0) ? styles.dividerHidden : undefined}
            />
            <div className={styles.group}>
              <RichToolbarColorMenu state={toolbarState} />
            </div>
          </div>

          <div ref={setItemRef(1)} className={styles.groupUnit}>
            <Divider
              orientation={DIVIDER_ORIENTATION.vertical}
              size={DIVIDER_SIZE.fixed}
              thickness={DIVIDER_THICKNESS.sm}
              className={!showDivider(1) ? styles.dividerHidden : undefined}
            />
            <div className={styles.group}>
              <RichToolbarHighlightMenu state={toolbarState} />
            </div>
          </div>

          <div ref={setItemRef(2)} className={styles.groupUnit}>
            <Divider
              orientation={DIVIDER_ORIENTATION.vertical}
              size={DIVIDER_SIZE.fixed}
              thickness={DIVIDER_THICKNESS.sm}
              className={!showDivider(2) ? styles.dividerHidden : undefined}
            />
            <div className={styles.group}>
              <RichToolbarHeadingMenu
                editor={editor}
                activeHeadingAction={toolbarState.activeHeadingAction}
                headingTriggerActive={toolbarState.headingTriggerActive}
              />
            </div>
          </div>
        </>
      )}

      <div ref={setItemRef(3)} className={styles.groupUnit}>
        <Divider
          orientation={DIVIDER_ORIENTATION.vertical}
          size={DIVIDER_SIZE.fixed}
          thickness={DIVIDER_THICKNESS.sm}
          className={!showDivider(3) ? styles.dividerHidden : undefined}
        />
        <div className={styles.group}>
          {LIST_ACTIONS.map((action) => (
            <RichToolbarActionButton
              key={action.key}
              editor={editor}
              action={action}
            />
          ))}
        </div>
      </div>

      {isBelowXs && (
        <div ref={setItemRef(4)} className={styles.groupUnit}>
          <Divider
            orientation={DIVIDER_ORIENTATION.vertical}
            size={DIVIDER_SIZE.fixed}
            thickness={DIVIDER_THICKNESS.sm}
            className={!showDivider(4) ? styles.dividerHidden : undefined}
          />
          <div className={styles.group}>
            <RichToolbarMoreMenu editor={editor} state={toolbarState} />
          </div>
        </div>
      )}
    </div>
  );
}
