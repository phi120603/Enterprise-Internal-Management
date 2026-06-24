import {
  RICH_LINK_ABSOLUTE_PROTOCOL_PATTERN,
  RICH_LINK_ALLOWED_PROTOCOLS,
  RICH_LINK_DISALLOWED_PROTOCOL_PATTERN,
} from "@/data/config/rich-link.config";

function isRelativeLink(input: string): boolean {
  return (
    input.startsWith("/") ||
    input.startsWith("./") ||
    input.startsWith("../") ||
    input.startsWith("#") ||
    input.startsWith("?")
  );
}

function looksLikeBareHost(input: string): boolean {
  return (
    input.startsWith("localhost") ||
    /\d+\.\d+\.\d+\.\d+/.test(input) ||
    /[a-z0-9-]+\.[a-z]{2,}/i.test(input)
  );
}

export function sanitizeRichLinkUrl(rawInput: string): string | null {
  const trimmedInput = rawInput.trim();
  if (!trimmedInput) {
    return null;
  }

  const compactInput = trimmedInput
    .replace(/[\u0000-\u001f\u007f\s]+/g, "")
    .toLowerCase();

  if (RICH_LINK_DISALLOWED_PROTOCOL_PATTERN.test(compactInput)) {
    return null;
  }

  if (isRelativeLink(trimmedInput)) {
    return trimmedInput;
  }

  const hasProtocol = RICH_LINK_ABSOLUTE_PROTOCOL_PATTERN.test(trimmedInput);
  const candidate = hasProtocol
    ? trimmedInput
    : looksLikeBareHost(trimmedInput)
      ? `https://${trimmedInput}`
      : trimmedInput;

  try {
    const parsedUrl = new URL(candidate);

    if (!RICH_LINK_ALLOWED_PROTOCOLS.has(parsedUrl.protocol)) {
      return null;
    }

    return parsedUrl.toString();
  } catch {
    return null;
  }
}

export function isExternalHttpLink(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
  } catch {
    return false;
  }
}

export function buildRichLinkAttributes(url: string): {
  href: string;
  target?: string;
  rel?: string;
} {
  if (isExternalHttpLink(url)) {
    return {
      href: url,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }

  return { href: url };
}
