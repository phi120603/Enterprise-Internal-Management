import { type CSSProperties } from "react";

export const DEFAULT_RICH_TEXTAREA_MIN_HEIGHT = 100;
export const DEFAULT_RICH_TEXTAREA_MAX_HEIGHT = 400;

export function buildRichTextareaEditorStyle(
  minHeight: number,
  maxHeight: number,
): CSSProperties {
  return {
    "--rich-textarea-min-height": `${minHeight}px`,
    "--rich-textarea-max-height": `${maxHeight}px`,
  } as CSSProperties;
}
