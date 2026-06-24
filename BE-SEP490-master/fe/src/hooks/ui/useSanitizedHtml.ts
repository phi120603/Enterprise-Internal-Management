import { useCallback, useMemo } from "react";
import { sanitizeRichTextHtml, type SanitizeHtmlConfig } from "@/lib";

type UseSanitizedHtmlOptions = {
  sanitize?: boolean;
  sanitizeConfig?: SanitizeHtmlConfig;
};

type UseSanitizedHtmlResult = {
  /** Sanitized version of the input `html` prop — use for display (e.g. dangerouslySetInnerHTML). */
  sanitized: string;
  /** Sanitize an arbitrary HTML string — use to clean editor output before submitting. */
  sanitize: (html?: string) => string;
};

export function useSanitizedHtml(
  html?: string,
  { sanitize = true, sanitizeConfig }: UseSanitizedHtmlOptions = {},
): UseSanitizedHtmlResult {
  const sanitizeFn = useCallback(
    (value?: string) => {
      if (!sanitize) return value ?? "";
      return sanitizeRichTextHtml(value, sanitizeConfig);
    },
    [sanitize, sanitizeConfig],
  );

  const sanitized = useMemo(() => sanitizeFn(html), [html, sanitizeFn]);

  return { sanitized, sanitize: sanitizeFn };
}
