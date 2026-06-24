import { forwardRef, useCallback, useRef } from "react";
import clsx from "clsx";
import { type Editor } from "@tiptap/react";
import styles from "./RichTextareaFormField.module.css";

import {
  RICH_TEXTAREA_VARIANTS,
  RichTextarea,
  type RichTextareaVariant,
} from "../../rich-textarea";
import { Message, MESSAGE_VARIANTS } from "../../feedback/message/Message";
import { type TextSize, TEXT_SIZES, Text } from "../../../typography/text";
import { Label } from "../../../ui/label";

type RichTextareaFormFieldProps = {
  id: string;
  label?: string;
  message?: string;
  error?: string;
  fullWidth?: boolean;
  textSize?: TextSize;
  required?: boolean;
  span?: 1 | 2;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  minHeight?: number;
  maxHeight?: number;
  richTextareaVariant?: RichTextareaVariant;
  className?: string;
  toolbarWrap?: boolean;
};

export const RichTextareaFormField = forwardRef<
  Editor,
  RichTextareaFormFieldProps
>(function RichTextareaFormField(
  {
    id,
    label,
    message,
    error,
    fullWidth,
    textSize = TEXT_SIZES.base,
    required,
    span = 1,
    value,
    onChange,
    onBlur,
    placeholder,
    maxLength,
    minHeight,
    maxHeight,
    richTextareaVariant = RICH_TEXTAREA_VARIANTS.default,
    className,
    toolbarWrap,
  },
  ref,
) {
  const editorRef = useRef<Editor | null>(null);

  const setEditorRef = useCallback(
    (editor: Editor | null) => {
      editorRef.current = editor;

      if (typeof ref === "function") {
        ref(editor);
        return;
      }

      if (ref) {
        ref.current = editor;
      }
    },
    [ref],
  );

  const handleLabelClick = useCallback(() => {
    editorRef.current?.commands.focus();
  }, []);

  const hasError = !!error;
  const variant = hasError
    ? RICH_TEXTAREA_VARIANTS.danger
    : richTextareaVariant;

  return (
    <div
      className={clsx(styles.wrapper, span === 2 && styles.span2, className)}
    >
      {label && (
        <Label
          htmlFor={id}
          required={required}
          size={textSize}
          onClick={handleLabelClick}
        >
          {label}
        </Label>
      )}

      <RichTextarea
        ref={setEditorRef}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        maxLength={maxLength}
        minHeight={minHeight}
        maxHeight={maxHeight}
        variant={variant}
        className={clsx(fullWidth && styles.fullWidth)}
        toolbarWrap={toolbarWrap}
      />

      {(message || error) && (
        <Message
          id={`${id}-message`}
          variant={hasError ? MESSAGE_VARIANTS.error : MESSAGE_VARIANTS.helper}
        >
          <Text textSize={textSize}>{error ?? message}</Text>
        </Message>
      )}
    </div>
  );
});
