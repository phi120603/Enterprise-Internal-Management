import { useEditorState } from "@tiptap/react";
import { type Editor } from "@tiptap/react";
import {
  COLOR_OPTIONS,
  DEFAULT_CUSTOM_COLOR,
  DEFAULT_CUSTOM_HIGHLIGHT,
  HEADING_ACTIONS,
  HIGHLIGHT_OPTIONS,
  type ToolbarAction,
  type ToolbarColorOption,
} from "./RichToolbar.const";
import {
  applyTextColor as setTextColor,
  canApplyTextColor as canSetTextColor,
  canUnsetTextColor as canClearTextColor,
  getActiveTextColor,
  getColorInputValue,
  isColorOptionActive as matchesColorOption,
  applyHighlight as setHighlight,
  canApplyHighlight as canSetHighlight,
  canUnsetHighlight as canClearHighlight,
  getActiveHighlightColor,
  getHighlightInputValue,
  applyLink as setLink,
  canApplyLink as canSetLink,
  canUnsetLink as canClearLink,
  getActiveLinkHref,
  unsetLink as clearLink,
} from "./richToolbar.util";

export type RichToolbarState = {
  activeHeadingAction: ToolbarAction;
  activeTextColor: string | null;
  canApplyCustomColor: boolean;
  canApplyTextColor: (color: string) => boolean;
  canUnsetTextColor: boolean;
  colorInputValue: string;
  colorTriggerActive: boolean;
  colorTriggerLabel: string;
  colorTriggerTitle: string;
  headingTriggerActive: boolean;
  isColorOptionActive: (option: ToolbarColorOption) => boolean;
  applyTextColor: (color: string | null) => void;
  // highlight
  activeHighlightColor: string | null;
  canApplyCustomHighlight: boolean;
  canApplyHighlight: (color: string) => boolean;
  canUnsetHighlight: boolean;
  highlightInputValue: string;
  highlightTriggerActive: boolean;
  highlightTriggerLabel: string;
  highlightTriggerTitle: string;
  isHighlightOptionActive: (option: ToolbarColorOption) => boolean;
  applyHighlight: (color: string | null) => void;
  // link
  activeLinkHref: string | null;
  canApplyLink: (url: string) => boolean;
  canUnsetLink: boolean;
  linkTriggerActive: boolean;
  linkTriggerTitle: string;
  applyLink: (url: string) => boolean;
  unsetLink: () => void;
};

export function useRichToolbar(editor: Editor | null): RichToolbarState | null {
  const state = useEditorState({
    editor,
    selector: (ctx) => {
      const e = ctx.editor;
      if (!e) return null;

      const activeTextColor = getActiveTextColor(e);
      const activeColorOption =
        COLOR_OPTIONS.find((option) =>
          matchesColorOption(activeTextColor, option),
        ) ?? null;

      const activeHeadingAction =
        HEADING_ACTIONS.find((action) => action.isActive(e)) ??
        HEADING_ACTIONS[0];

      const colorTriggerActive = activeTextColor !== null;
      const colorTriggerLabel =
        activeColorOption?.label ?? (activeTextColor ? "Custom" : "Color");
      const colorTriggerTitle = activeTextColor
        ? `Current text color: ${activeColorOption?.label ?? activeTextColor}`
        : "Text color";

      const activeHighlightColor = getActiveHighlightColor(e);
      const activeHighlightOption =
        HIGHLIGHT_OPTIONS.find((option) =>
          matchesColorOption(activeHighlightColor, option),
        ) ?? null;

      const activeLinkHref = getActiveLinkHref(e);
      const linkTriggerActive = activeLinkHref !== null;
      const linkTriggerTitle = activeLinkHref
        ? `Current link: ${activeLinkHref}`
        : "Insert link";

      const highlightTriggerActive = activeHighlightColor !== null;
      const highlightTriggerLabel =
        activeHighlightOption?.label ??
        (activeHighlightColor ? "Custom" : "Highlight");
      const highlightTriggerTitle = activeHighlightColor
        ? `Current highlight: ${activeHighlightOption?.label ?? activeHighlightColor}`
        : "Text highlight";

      return {
        activeHeadingAction,
        activeTextColor,
        canApplyCustomColor: canSetTextColor(e, DEFAULT_CUSTOM_COLOR),
        canApplyTextColor: (color: string) => canSetTextColor(e, color),
        canUnsetTextColor: canClearTextColor(e),
        colorInputValue: getColorInputValue(activeTextColor),
        colorTriggerActive,
        colorTriggerLabel,
        colorTriggerTitle,
        headingTriggerActive: activeHeadingAction.key !== "paragraph",
        isColorOptionActive: (option: ToolbarColorOption) =>
          matchesColorOption(activeTextColor, option),
        applyTextColor: (color: string | null) => setTextColor(e, color),
        // highlight
        activeHighlightColor,
        canApplyCustomHighlight: canSetHighlight(e, DEFAULT_CUSTOM_HIGHLIGHT),
        canApplyHighlight: (color: string) => canSetHighlight(e, color),
        canUnsetHighlight: canClearHighlight(e),
        highlightInputValue: getHighlightInputValue(activeHighlightColor),
        highlightTriggerActive,
        highlightTriggerLabel,
        highlightTriggerTitle,
        isHighlightOptionActive: (option: ToolbarColorOption) =>
          matchesColorOption(activeHighlightColor, option),
        applyHighlight: (color: string | null) => setHighlight(e, color),
        // link
        activeLinkHref,
        canApplyLink: (url: string) => canSetLink(e, url),
        canUnsetLink: canClearLink(e),
        linkTriggerActive,
        linkTriggerTitle,
        applyLink: (url: string) => setLink(e, url),
        unsetLink: () => clearLink(e),
      };
    },
  });

  return state ?? null;
}
