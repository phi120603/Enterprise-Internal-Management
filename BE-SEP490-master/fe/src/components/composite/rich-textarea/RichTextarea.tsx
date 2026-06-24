import { forwardRef } from "react";
import clsx from "clsx";
import { EditorContent, type Editor } from "@tiptap/react";
import styles from "./RichTextarea.module.css";
import { RichToolbar } from "./rich-toolbar";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  buildRichTextareaEditorStyle,
  DEFAULT_RICH_TEXTAREA_MAX_HEIGHT,
  DEFAULT_RICH_TEXTAREA_MIN_HEIGHT,
} from "./richTextarea.util";
import { CharCounter as RichTextareaCharCounter } from "../../ui/char-counter";
import { useRichTextareaEditor } from "./useRichTextareaEditor";

export const RICH_TEXTAREA_VARIANTS = {
  default: "variant_default",
  success: "variant_success",
  danger: "variant_danger",
} as const;

export type RichTextareaVariant =
  (typeof RICH_TEXTAREA_VARIANTS)[keyof typeof RICH_TEXTAREA_VARIANTS];

type RichTextareaProps = {
  variant?: RichTextareaVariant;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  className?: string;
  placeholder?: string;
  maxLength?: number;
  minHeight?: number;
  maxHeight?: number;
  toolbarWrap?: boolean;
  plainText?: boolean;
  disableSpellcheck?: boolean;
};

export const RichTextarea = forwardRef<Editor, RichTextareaProps>(
  function RichTextarea(
    {
      variant = RICH_TEXTAREA_VARIANTS.default,
      value,
      onChange,
      onBlur,
      className,
      placeholder,
      maxLength,
      minHeight = DEFAULT_RICH_TEXTAREA_MIN_HEIGHT,
      maxHeight = DEFAULT_RICH_TEXTAREA_MAX_HEIGHT,
      toolbarWrap,
      plainText = APP_CONFIG.ui.richTextarea.plainText,
      disableSpellcheck = APP_CONFIG.ui.richTextarea.disableSpellcheck,
    },
    ref,
  ) {
    const { editor, charCount } = useRichTextareaEditor({
      value,
      onChange,
      onBlur,
      placeholder,
      maxLength,
      plainText,
      disableSpellcheck,
      ref,
    });

    const editorStyle = buildRichTextareaEditorStyle(minHeight, maxHeight);

    return (
      <div className={styles.root}>
        {!plainText && <RichToolbar editor={editor} wrap={toolbarWrap} />}
        <div className={clsx(styles.textarea, styles[variant], className)}>
          <EditorContent
            editor={editor}
            className={styles.editorContent}
            style={editorStyle}
          />
        </div>

        <RichTextareaCharCounter
          charCount={charCount}
          maxLength={maxLength}
          className={styles.charCounter}
          dangerClassName={styles.charCounterDanger}
        />
      </div>
    );
  },
);
