import { useEffect, useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";

const NAVIGATION_INTENT_MAX_AGE_MS = 10_000;

type NavigationIntentListener = () => void;

let pendingPathname: string | null = null;
let clearIntentTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<NavigationIntentListener>();

function notifyNavigationIntentListeners() {
  listeners.forEach((listener) => listener());
}

function setPendingPathname(nextPathname: string | null) {
  pendingPathname = nextPathname;
  notifyNavigationIntentListeners();
}

function clearPendingPathnameTimer() {
  if (!clearIntentTimer) {
    return;
  }

  clearTimeout(clearIntentTimer);
  clearIntentTimer = null;
}

function schedulePendingPathnameSafetyClear() {
  clearPendingPathnameTimer();

  clearIntentTimer = setTimeout(() => {
    setPendingPathname(null);
    clearIntentTimer = null;
  }, NAVIGATION_INTENT_MAX_AGE_MS);
}

export function emitNavigationIntent(pathname?: string) {
  if (!pathname) {
    return;
  }

  const normalizedPathname = pathname.split("?")[0].split("#")[0];
  if (!normalizedPathname) {
    return;
  }

  setPendingPathname(normalizedPathname);
  schedulePendingPathnameSafetyClear();
}

export function clearNavigationIntent() {
  clearPendingPathnameTimer();
  if (pendingPathname === null) {
    return;
  }

  setPendingPathname(null);
}

function subscribeNavigationIntent(listener: NavigationIntentListener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getNavigationIntentSnapshot() {
  return pendingPathname;
}

export function useNavigationIntentPath() {
  const location = useLocation();
  const intentPath = useSyncExternalStore(
    subscribeNavigationIntent,
    getNavigationIntentSnapshot,
    getNavigationIntentSnapshot,
  );

  useEffect(() => {
    if (intentPath && intentPath === location.pathname) {
      clearNavigationIntent();
    }
  }, [intentPath, location.pathname]);

  return intentPath;
}
