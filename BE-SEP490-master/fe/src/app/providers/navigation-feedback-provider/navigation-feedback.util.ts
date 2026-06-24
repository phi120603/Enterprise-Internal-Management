import { ROUTES } from "@/data/config/routing/routes";

const FEEDBACK_EXCLUDED_PATHS = new Set<string>([
  ROUTES.login.path,
  ROUTES.forgotPassword.path,
  ROUTES.unauthorized.path,
]);

export function buildLocationPath(pathname: string, search = "", hash = "") {
  return `${pathname}${search}${hash}`;
}

export function normalizeLocationPath(path: string) {
  return path.split(/[?#]/, 1)[0] ?? path;
}

export function isFeedbackExcludedPath(path: string | null | undefined) {
  if (!path) {
    return true;
  }

  return FEEDBACK_EXCLUDED_PATHS.has(normalizeLocationPath(path));
}

type ResolveFeedbackRedirectPathParams = {
  blockedPath?: string | null;
  currentTrackedPath?: string | null;
  previousTrackedPath?: string | null;
};

export function resolveFeedbackRedirectPath({
  blockedPath,
  currentTrackedPath,
  previousTrackedPath,
}: ResolveFeedbackRedirectPathParams) {
  const normalizedBlockedPath = blockedPath
    ? normalizeLocationPath(blockedPath)
    : null;
  const normalizedCurrentTrackedPath = currentTrackedPath
    ? normalizeLocationPath(currentTrackedPath)
    : null;

  if (
    currentTrackedPath &&
    normalizedBlockedPath &&
    normalizedCurrentTrackedPath &&
    normalizedBlockedPath !== normalizedCurrentTrackedPath &&
    !isFeedbackExcludedPath(currentTrackedPath)
  ) {
    return currentTrackedPath;
  }

  if (
    previousTrackedPath &&
    !isFeedbackExcludedPath(previousTrackedPath) &&
    (!normalizedBlockedPath ||
      normalizeLocationPath(previousTrackedPath) !== normalizedBlockedPath)
  ) {
    return previousTrackedPath;
  }

  return ROUTES.home.path;
}
