import clsx from "clsx";
import { useSanitizedHtml } from "@/hooks/ui";
import { type SanitizeHtmlConfig } from "@/lib";
import styles from "./RichTextDisplay.module.css";

export const RICH_TEXT_DISPLAY_VARIANTS = {
  default: "variant_default",
  subtle: "variant_subtle",
  bordered: "variant_bordered",
  detailField: "variant_detailField",
} as const;

export type RichTextDisplayVariant =
  (typeof RICH_TEXT_DISPLAY_VARIANTS)[keyof typeof RICH_TEXT_DISPLAY_VARIANTS];

type RichTextDisplayProps = React.HTMLAttributes<HTMLDivElement> & {
  html?: string;
  variant?: RichTextDisplayVariant;
  emptyFallback?: React.ReactNode;
  sanitize?: boolean;
  sanitizeConfig?: SanitizeHtmlConfig;
};

function isHtmlEmpty(html?: string): boolean {
  if (!html) return true;

  const textOnly = html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();

  return textOnly.length === 0;
}

export function RichTextDisplay({
  html,
  variant = RICH_TEXT_DISPLAY_VARIANTS.default,
  className,
  emptyFallback,
  sanitize = true,
  sanitizeConfig,
  ...props
}: RichTextDisplayProps) {
  const { sanitized: renderedHtml } = useSanitizedHtml(html, {
    sanitize,
    sanitizeConfig,
  });

  const empty = isHtmlEmpty(renderedHtml);

  if (empty && emptyFallback !== undefined) {
    return (
      <div {...props} className={clsx(styles.root, styles.empty, className)}>
        {emptyFallback}
      </div>
    );
  }

  return (
    <div
      {...props}
      className={clsx(styles.root, styles[variant], className)}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
}
