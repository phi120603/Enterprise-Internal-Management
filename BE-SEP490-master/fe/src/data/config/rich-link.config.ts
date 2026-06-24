export const RICH_LINK_ABSOLUTE_PROTOCOL_PATTERN = /^[a-z][a-z0-9+.-]*:/i;

export const RICH_LINK_DISALLOWED_PROTOCOL_PATTERN =
  /^(javascript|data|vbscript|file|blob):/i;

export const RICH_LINK_ALLOWED_PROTOCOLS = new Set([
  "http:",
  "https:",
  "mailto:",
  "tel:",
]);
