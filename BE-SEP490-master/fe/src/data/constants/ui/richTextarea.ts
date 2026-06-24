export type RichTextareaColorOption = {
  key: string;
  label: string;
  value: string | null;
  swatch: string;
};

export const DEFAULT_CUSTOM_TEXT_COLOR = "#3a7fc6";

export const DEFAULT_CUSTOM_HIGHLIGHT_COLOR = "#fef08a";

export const RICH_TEXT_COLOR_OPTIONS: RichTextareaColorOption[] = [
  {
    key: "default",
    label: "Default",
    value: null,
    swatch: "var(--ui-text)",
  },
  {
    key: "slate",
    label: "Slate",
    value: "#374151",
    swatch: "#374151",
  },
  {
    key: "blue",
    label: "Blue",
    value: "#3a7fc6",
    swatch: "#3a7fc6",
  },
  {
    key: "green",
    label: "Green",
    value: "#16a34a",
    swatch: "#16a34a",
  },
  {
    key: "amber",
    label: "Amber",
    value: "#ca8a04",
    swatch: "#ca8a04",
  },
  {
    key: "red",
    label: "Red",
    value: "#dc2626",
    swatch: "#dc2626",
  },
];

export const RICH_TEXT_HIGHLIGHT_OPTIONS: RichTextareaColorOption[] = [
  {
    key: "none",
    label: "None",
    value: null,
    swatch: "var(--ui-text)",
  },
  {
    key: "yellow",
    label: "Yellow",
    value: "#fef08a",
    swatch: "#fef08a",
  },
  {
    key: "green",
    label: "Green",
    value: "#bbf7d0",
    swatch: "#bbf7d0",
  },
  {
    key: "blue",
    label: "Blue",
    value: "#bfdbfe",
    swatch: "#bfdbfe",
  },
  {
    key: "pink",
    label: "Pink",
    value: "#fbcfe8",
    swatch: "#fbcfe8",
  },
  {
    key: "orange",
    label: "Orange",
    value: "#fed7aa",
    swatch: "#fed7aa",
  },
];
