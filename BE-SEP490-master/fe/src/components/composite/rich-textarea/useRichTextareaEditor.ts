import { useEffect, useRef, useState, type ForwardedRef } from "react";
import { useEditor, type Editor } from "@tiptap/react";
import { sanitizeRichTextHtml } from "@/lib";
import { buildRichLinkAttributes, sanitizeRichLinkUrl } from "@/utils";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import Placeholder from "@tiptap/extension-placeholder";

type UseRichTextareaEditorOptions = {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  plainText?: boolean;
  disableSpellcheck?: boolean;
  ref?: ForwardedRef<Editor>;
};

export function useRichTextareaEditor({
  value,
  onChange,
  onBlur,
  placeholder,
  maxLength,
  plainText,
  disableSpellcheck,
  ref,
}: UseRichTextareaEditorOptions) {
  const [charCount, setCharCount] = useState(0);

  const onChangeRef = useRef(onChange);
  const onBlurRef = useRef(onBlur);
  const maxLengthRef = useRef(maxLength);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    onBlurRef.current = onBlur;
  }, [onBlur]);

  useEffect(() => {
    maxLengthRef.current = maxLength;
  }, [maxLength]);

  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          link: false,
        }),
        Link.configure({
          openOnClick: false,
          autolink: false,
          linkOnPaste: true,
          HTMLAttributes: {
            rel: null,
            target: null,
          },
        }),
        TextStyle,
        Color,
        Highlight.configure({ multicolor: true }),
        Placeholder.configure({ placeholder: placeholder || "" }),
      ],
      content: value || "",
      editorProps: {
        attributes: disableSpellcheck
          ? {
              spellcheck: "false",
              autocorrect: "off",
              autocapitalize: "off",
              "data-gramm": "false",
              "data-gramm_editor": "false",
              "data-enable-grammarly": "false",
            }
          : undefined,
        handlePaste(view, event) {
          const currentMaxLength = maxLengthRef.current;
          if (currentMaxLength === undefined) return false;

          const currentLength = view.state.doc.textContent.length;
          const { selection } = view.state;
          const selectedLength =
            selection.to > selection.from
              ? view.state.doc.textBetween(selection.from, selection.to).length
              : 0;
          const remaining = currentMaxLength - currentLength + selectedLength;

          if (remaining <= 0) return true;

          const pastedText = event.clipboardData?.getData("text/plain") ?? "";
          if (pastedText.length <= remaining) return false;

          const truncated = pastedText.slice(0, remaining);
          const { tr } = view.state;
          view.dispatch(tr.insertText(truncated, selection.from, selection.to));
          return true;
        },
      },
      onCreate({ editor }) {
        // TipTap có thể gọi onCreate trong phase chưa commit mount — tránh setState đồng bộ ở đây.
        queueMicrotask(() => {
          setCharCount(editor.getText().length);
        });
      },
      onUpdate({ editor }) {
        const html = editor.getHTML();
        const text = editor.getText();
        const currentMaxLength = maxLengthRef.current;

        if (currentMaxLength !== undefined && text.length > currentMaxLength) {
          editor.commands.undo();
          return;
        }

        setCharCount(text.length);
        onChangeRef.current?.(plainText ? text : sanitizeRichTextHtml(html));
      },
      onBlur({ editor }) {
        const blurValue = plainText ? editor.getText() : editor.getHTML();
        onBlurRef.current?.(
          plainText ? blurValue : sanitizeRichTextHtml(blurValue),
        );
      },
    },
    [disableSpellcheck],
  );

  useEffect(() => {
    if (!editor || value === undefined) return;

    if (value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }

    setCharCount(editor.getText().length);
  }, [editor, value]);

  useEffect(() => {
    if (!editor || plainText) {
      return;
    }

    function handleShortcut(event: KeyboardEvent) {
      if (!editor.isFocused) {
        return;
      }

      const isLinkShortcut =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      if (!isLinkShortcut) {
        return;
      }

      event.preventDefault();

      const currentLink = editor.getAttributes("link").href;
      const rawInput = window.prompt(
        "Enter a URL (http, https, mailto, tel, or relative path)",
        typeof currentLink === "string" ? currentLink : "",
      );

      if (rawInput === null) {
        return;
      }

      const sanitizedUrl = sanitizeRichLinkUrl(rawInput);
      if (!sanitizedUrl) {
        if (!rawInput.trim()) {
          editor.chain().focus().extendMarkRange("link").unsetLink().run();
          return;
        }

        window.alert(
          "Invalid URL. Allowed: http, https, mailto, tel, or relative links.",
        );
        return;
      }

      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink(buildRichLinkAttributes(sanitizedUrl))
        .run();
    }

    window.addEventListener("keydown", handleShortcut);

    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, [editor, plainText]);

  useEffect(() => {
    if (!ref) return;

    if (typeof ref === "function") {
      ref(editor);
      return () => ref(null);
    }

    ref.current = editor;

    return () => {
      ref.current = null;
    };
  }, [editor, ref]);

  return {
    editor,
    charCount,
  };
}
