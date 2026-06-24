import { MESSAGES } from "@/data/constants/messages";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { SystemStatusPage } from "../status-page/SystemStatusPage";

type ErrorContent = {
  statusLabel: string;
  heading: string;
  description: string;
  detail?: string;
};

function getRouteErrorContent(
  status: number,
  statusText?: string,
  data?: unknown,
) {
  const dataMessage = typeof data === "string" ? data : undefined;

  if (status === 404) {
    return {
      statusLabel: String(status),
      heading: MESSAGES.system.notFound.heading,
      description: MESSAGES.system.notFound.description,
      detail: dataMessage ?? statusText,
    } satisfies ErrorContent;
  }

  if (status === 401) {
    return {
      statusLabel: String(status),
      heading: MESSAGES.system.unauthorized.heading,
      description: dataMessage ?? MESSAGES.system.unauthorized.description,
      detail: dataMessage ? statusText : undefined,
    } satisfies ErrorContent;
  }

  if (status === 403) {
    return {
      statusLabel: String(status),
      heading: MESSAGES.system.forbidden.heading,
      description: dataMessage ?? MESSAGES.system.forbidden.description,
      detail: dataMessage ? statusText : undefined,
    } satisfies ErrorContent;
  }

  return {
    statusLabel: String(status),
    heading: MESSAGES.system.serverError.heading,
    description: dataMessage ?? MESSAGES.system.serverError.description,
    detail: dataMessage ? statusText : statusText || undefined,
  } satisfies ErrorContent;
}

function getErrorContent(error: unknown): ErrorContent {
  if (isRouteErrorResponse(error)) {
    return getRouteErrorContent(error.status, error.statusText, error.data);
  }

  const err = error instanceof Error ? error : null;

  return {
    statusLabel: "500",
    heading: MESSAGES.system.serverError.heading,
    description: MESSAGES.system.serverError.description,
    detail: err?.message,
  };
}

export function ErrorPage() {
  const error = useRouteError();
  const content = getErrorContent(error);

  return (
    <SystemStatusPage
      statusLabel={content.statusLabel}
      heading={content.heading}
      description={content.description}
      detail={content.detail}
      fullPage
    />
  );
}
