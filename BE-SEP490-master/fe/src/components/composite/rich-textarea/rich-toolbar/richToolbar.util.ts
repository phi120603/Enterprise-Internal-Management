import { type Editor } from "@tiptap/react";
import {
  DEFAULT_CUSTOM_COLOR,
  DEFAULT_CUSTOM_HIGHLIGHT,
  type ToolbarAction,
  type ToolbarColorOption,
} from "./RichToolbar.const";
import { buildRichLinkAttributes, sanitizeRichLinkUrl } from "@/utils";

const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

function normalizeColorValue(color?: string | null) {
  return color?.trim().toLowerCase() ?? null;
}

export function getActiveTextColor(editor: Editor): string | null {
  const color = editor.getAttributes("textStyle").color;

  if (typeof color !== "string") {
    return null;
  }

  const normalizedColor = color.trim();
  return normalizedColor.length > 0 ? normalizedColor : null;
}

export function isColorOptionActive(
  activeColor: string | null,
  option: ToolbarColorOption,
) {
  if (option.value === null) {
    return activeColor === null;
  }

  return normalizeColorValue(activeColor) === normalizeColorValue(option.value);
}

export function canApplyTextColor(editor: Editor, color: string) {
  return editor.can().chain().focus().setColor(color).run();
}

export function canUnsetTextColor(editor: Editor) {
  return editor.can().chain().focus().unsetColor().run();
}

export function applyTextColor(editor: Editor, color: string | null) {
  const chain = editor.chain().focus();

  if (color === null) {
    chain.unsetColor().run();
    return;
  }

  chain.setColor(color).run();
}

export function getColorInputValue(activeColor: string | null) {
  if (activeColor && HEX_COLOR_PATTERN.test(activeColor)) {
    return activeColor;
  }

  return DEFAULT_CUSTOM_COLOR;
}

export function getHeadingLevel(
  action: ToolbarAction,
): 1 | 2 | 3 | 4 | 5 | 6 | null {
  switch (action.key) {
    case "heading1":
      return 1;
    case "heading2":
      return 2;
    case "heading3":
      return 3;
    case "heading4":
      return 4;
    case "heading5":
      return 5;
    case "heading6":
      return 6;
    default:
      return null;
  }
}

export function getActiveHighlightColor(editor: Editor): string | null {
  const color = editor.getAttributes("highlight").color;

  if (typeof color !== "string") {
    return null;
  }

  const normalizedColor = color.trim();
  return normalizedColor.length > 0 ? normalizedColor : null;
}

export function canApplyHighlight(editor: Editor, color: string) {
  return editor.can().chain().focus().setHighlight({ color }).run();
}

export function canUnsetHighlight(editor: Editor) {
  return editor.can().chain().focus().unsetHighlight().run();
}

export function applyHighlight(editor: Editor, color: string | null) {
  const chain = editor.chain().focus();

  if (color === null) {
    chain.unsetHighlight().run();
    return;
  }

  chain.setHighlight({ color }).run();
}

export function getHighlightInputValue(activeColor: string | null) {
  if (activeColor && HEX_COLOR_PATTERN.test(activeColor)) {
    return activeColor;
  }

  return DEFAULT_CUSTOM_HIGHLIGHT;
}

export function getActiveLinkHref(editor: Editor): string | null {
  const href = editor.getAttributes("link").href;

  if (typeof href !== "string") {
    return null;
  }

  const normalizedHref = href.trim();
  return normalizedHref.length > 0 ? normalizedHref : null;
}

export function canApplyLink(editor: Editor, rawUrl: string) {
  const sanitizedUrl = sanitizeRichLinkUrl(rawUrl);
  if (!sanitizedUrl) {
    return false;
  }

  return editor
    .can()
    .chain()
    .focus()
    .setLink(buildRichLinkAttributes(sanitizedUrl))
    .run();
}

export function applyLink(editor: Editor, rawUrl: string) {
  const sanitizedUrl = sanitizeRichLinkUrl(rawUrl);
  if (!sanitizedUrl) {
    return false;
  }

  editor
    .chain()
    .focus()
    .extendMarkRange("link")
    .setLink(buildRichLinkAttributes(sanitizedUrl))
    .run();

  return true;
}

export function canUnsetLink(editor: Editor) {
  return editor.can().chain().focus().unsetLink().run();
}

export function unsetLink(editor: Editor) {
  editor.chain().focus().extendMarkRange("link").unsetLink().run();
}
