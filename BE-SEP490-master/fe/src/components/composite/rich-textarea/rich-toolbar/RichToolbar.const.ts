import { type Editor } from "@tiptap/react";
import { type IconKey } from "../../../ui/icon/icons";
import {
  DEFAULT_CUSTOM_TEXT_COLOR,
  DEFAULT_CUSTOM_HIGHLIGHT_COLOR,
  RICH_TEXT_COLOR_OPTIONS,
  RICH_TEXT_HIGHLIGHT_OPTIONS,
  type RichTextareaColorOption,
} from "@/data/constants/ui/richTextarea";

export type ToolbarAction = {
  menuLabel?: string;
  shortcut?: string;
  key: string;
  label: string;
  icon?: IconKey;
  ariaLabel: string;
  isActive: (editor: Editor) => boolean;
  canRun: (editor: Editor) => boolean;
  run: (editor: Editor) => void;
};

export type ToolbarColorOption = RichTextareaColorOption;

export const DEFAULT_CUSTOM_COLOR = DEFAULT_CUSTOM_TEXT_COLOR;

export const DEFAULT_CUSTOM_HIGHLIGHT = DEFAULT_CUSTOM_HIGHLIGHT_COLOR;

export const COLOR_OPTIONS = RICH_TEXT_COLOR_OPTIONS;

export const HIGHLIGHT_OPTIONS = RICH_TEXT_HIGHLIGHT_OPTIONS;

export const INLINE_ACTIONS: ToolbarAction[] = [
  {
    key: "bold",
    label: "B",
    ariaLabel: "Bold",
    isActive: (editor) => editor.isActive("bold"),
    canRun: (editor) => editor.can().chain().focus().toggleBold().run(),
    run: (editor) => editor.chain().focus().toggleBold().run(),
  },
  {
    key: "italic",
    label: "I",
    ariaLabel: "Italic",
    isActive: (editor) => editor.isActive("italic"),
    canRun: (editor) => editor.can().chain().focus().toggleItalic().run(),
    run: (editor) => editor.chain().focus().toggleItalic().run(),
  },
  {
    key: "underline",
    label: "U",
    ariaLabel: "Underline",
    isActive: (editor) => editor.isActive("underline"),
    canRun: (editor) => editor.can().chain().focus().toggleUnderline().run(),
    run: (editor) => editor.chain().focus().toggleUnderline().run(),
  },
  {
    key: "strike",
    label: "S",
    ariaLabel: "Strike",
    isActive: (editor) => editor.isActive("strike"),
    canRun: (editor) => editor.can().chain().focus().toggleStrike().run(),
    run: (editor) => editor.chain().focus().toggleStrike().run(),
  },
];

export const HEADING_ACTIONS: ToolbarAction[] = [
  {
    key: "paragraph",
    label: "Paragraph",
    menuLabel: "Paragraph",
    shortcut: "Ctrl+Alt+0",
    ariaLabel: "Paragraph",
    isActive: (editor) => editor.isActive("paragraph"),
    canRun: (editor) => editor.can().chain().focus().setParagraph().run(),
    run: (editor) => editor.chain().focus().setParagraph().run(),
  },
  {
    key: "heading1",
    label: "Heading 1",
    menuLabel: "Heading 1",
    shortcut: "Ctrl+Alt+1",
    ariaLabel: "Heading level 1",
    isActive: (editor) => editor.isActive("heading", { level: 1 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 1 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 1 }).run(),
  },
  {
    key: "heading2",
    label: "Heading 2",
    menuLabel: "Heading 2",
    shortcut: "Ctrl+Alt+2",
    ariaLabel: "Heading level 2",
    isActive: (editor) => editor.isActive("heading", { level: 2 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 2 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    key: "heading3",
    label: "Heading 3",
    menuLabel: "Heading 3",
    shortcut: "Ctrl+Alt+3",
    ariaLabel: "Heading level 3",
    isActive: (editor) => editor.isActive("heading", { level: 3 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 3 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 3 }).run(),
  },
  {
    key: "heading4",
    label: "Heading 4",
    menuLabel: "Heading 4",
    shortcut: "Ctrl+Alt+4",
    ariaLabel: "Heading level 4",
    isActive: (editor) => editor.isActive("heading", { level: 4 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 4 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 4 }).run(),
  },
  {
    key: "heading5",
    label: "Heading 5",
    menuLabel: "Heading 5",
    shortcut: "Ctrl+Alt+5",
    ariaLabel: "Heading level 5",
    isActive: (editor) => editor.isActive("heading", { level: 5 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 5 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 5 }).run(),
  },
  {
    key: "heading6",
    label: "Heading 6",
    menuLabel: "Heading 6",
    shortcut: "Ctrl+Alt+6",
    ariaLabel: "Heading level 6",
    isActive: (editor) => editor.isActive("heading", { level: 6 }),
    canRun: (editor) =>
      editor.can().chain().focus().toggleHeading({ level: 6 }).run(),
    run: (editor) => editor.chain().focus().toggleHeading({ level: 6 }).run(),
  },
];

export const LIST_ACTIONS: ToolbarAction[] = [
  {
    key: "bulletList",
    label: "UL",
    icon: "unorderedList",
    ariaLabel: "Bulleted list",
    isActive: (editor) => editor.isActive("bulletList"),
    canRun: (editor) => editor.can().chain().focus().toggleBulletList().run(),
    run: (editor) => editor.chain().focus().toggleBulletList().run(),
  },
  {
    key: "orderedList",
    label: "OL",
    icon: "orderedList",
    ariaLabel: "Ordered list",
    isActive: (editor) => editor.isActive("orderedList"),
    canRun: (editor) => editor.can().chain().focus().toggleOrderedList().run(),
    run: (editor) => editor.chain().focus().toggleOrderedList().run(),
  },
];
