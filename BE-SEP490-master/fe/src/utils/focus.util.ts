const FOCUSABLE_SELECTOR = `
  button:not(:disabled),
  [href],
  input:not(:disabled),
  select:not(:disabled),
  textarea:not(:disabled),
  [tabindex]:not([tabindex="-1"]),
  [contenteditable="true"]
`;

export function getFocusable(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];

  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter((el) => !el.hasAttribute("disabled"));
}

export function getFirstFocusable(container: HTMLElement | null) {
  return getFocusable(container)[0];
}

export function focusFirstError(errors: Record<string, unknown>) {
  const firstField = Object.keys(errors)[0];
  if (!firstField) return;

  const element = document.getElementById(firstField);

  if (element instanceof HTMLElement) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    element.focus();
  }
}
