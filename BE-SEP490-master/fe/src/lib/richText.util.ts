import DOMPurify, { type Config } from "dompurify";

export type SanitizeHtmlConfig = Config;

const HTML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const DEFAULT_SANITIZE_HTML_CONFIG: Config = {
  ALLOWED_TAGS: [
    "a",
    "b",
    "blockquote",
    "br",
    "code",
    "em",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "hr",
    "i",
    "li",
    "ol",
    "p",
    "pre",
    "s",
    "span",
    "strong",
    "u",
    "ul",
  ],
  ALLOWED_ATTR: ["href", "target", "rel", "title", "style"],
  ALLOW_DATA_ATTR: false,
};

function preserveInlineTextColor(html: string): string {
  if (typeof document === "undefined") {
    return html;
  }

  const container = document.createElement("div");
  container.innerHTML = html;

  container.querySelectorAll<HTMLElement>("[style]").forEach((element) => {
    const color = element.style.color.trim();

    if (!color) {
      element.removeAttribute("style");
      return;
    }

    element.setAttribute("style", `color: ${color};`);
  });

  return container.innerHTML;
}

export function sanitizeRichTextHtml(
  html?: string,
  config: SanitizeHtmlConfig = DEFAULT_SANITIZE_HTML_CONFIG,
): string {
  if (!html) return "";

  const sanitizedHtml = DOMPurify.sanitize(html, config);
  return preserveInlineTextColor(sanitizedHtml);
}

function escapeHtmlText(text: string): string {
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

export function stripHtmlTags(html?: string): string {
  if (!html) return "";

  const normalizedHtml = html
    .replace(/<\s*br\s*\/?\s*>/gi, "\n")
    .replace(/<\/\s*(p|div|li|blockquote|pre|h[1-6])\s*>/gi, "\n");

  if (typeof document === "undefined") {
    return normalizedHtml
      .replace(/<[^>]*>/g, "")
      .replace(/\u00A0/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  const container = document.createElement("div");
  container.innerHTML = normalizedHtml;

  return (container.textContent ?? "")
    .replace(/\u00A0/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function wrapPlainTextInParagraphHtml(input?: string): string {
  if (!input) return "";

  const normalizedInput = input.replace(/\r\n?/g, "\n").trim();
  if (!normalizedInput) return "";

  // Treat Excel text as plain text, not HTML, then format into paragraph blocks.
  const safeText = escapeHtmlText(normalizedInput);
  const paragraphs = safeText
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return paragraphs
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br />")}</p>`)
    .join("");
}
